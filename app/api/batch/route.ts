import { NextRequest, NextResponse } from "next/server";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const archiver = require("archiver") as typeof import("archiver");
import { PassThrough } from "stream";
import {
  validateFile,
  getOutputExtension,
  MAX_FILES_BATCH,
} from "@/lib/fileValidation";
import { convertHeicToJpg } from "@/lib/converters/heicConverter";
import { convertRawToJpg, convertGeneric } from "@/lib/converters/rawConverter";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];
    const quality = parseInt((formData.get("quality") as string) ?? "90");
    const format = ((formData.get("format") as string) ?? "jpeg").replace(
      "jpg",
      "jpeg"
    ) as "jpeg" | "png" | "webp";

    if (!files.length) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    if (files.length > MAX_FILES_BATCH) {
      return NextResponse.json(
        { error: `Maximum ${MAX_FILES_BATCH} files per batch.` },
        { status: 400 }
      );
    }

    for (const file of files) {
      const v = validateFile(file.name, file.size, file.type);
      if (!v.valid) {
        return NextResponse.json(
          { error: `${file.name}: ${v.error}` },
          { status: 400 }
        );
      }
    }

    const outputExt = getOutputExtension(format);
    const results: Array<{ name: string; buffer: Buffer }> = [];

    // Process in chunks of 5 concurrently
    for (let i = 0; i < files.length; i += 5) {
      const chunk = files.slice(i, i + 5);
      const converted = await Promise.all(
        chunk.map(async (file) => {
          const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
          const inputBuffer = Buffer.from(await file.arrayBuffer());

          let result: { buffer: Buffer; format: string; size: number };
          if (["heic", "heif"].includes(ext)) {
            result = await convertHeicToJpg(inputBuffer, { quality, format });
          } else if (["nef", "cr2", "arw", "dng"].includes(ext)) {
            result = await convertRawToJpg(inputBuffer, { quality, format });
          } else {
            result = await convertGeneric(inputBuffer, { quality, format });
          }

          const baseName = file.name.replace(/\.[^.]+$/, "");
          return { name: `${baseName}.${outputExt}`, buffer: result.buffer };
        })
      );
      results.push(...converted);
    }

    // Build ZIP in memory
    const archive = archiver("zip", { zlib: { level: 6 } });
    const passthrough = new PassThrough();
    const chunks: Buffer[] = [];

    passthrough.on("data", (chunk: Buffer) => chunks.push(chunk));

    await new Promise<void>((resolve, reject) => {
      passthrough.on("end", resolve);
      passthrough.on("error", reject);
      archive.on("error", reject);
      archive.pipe(passthrough);
      for (const { name, buffer } of results) {
        archive.append(buffer, { name });
      }
      archive.finalize();
    });

    const zipBuffer = Buffer.concat(chunks);

    return new NextResponse(zipBuffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="converted_images.zip"`,
        "Content-Length": zipBuffer.length.toString(),
        "X-File-Count": results.length.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Batch conversion error:", error);
    return NextResponse.json(
      { error: "Batch conversion failed. Please try again." },
      { status: 500 }
    );
  }
}
