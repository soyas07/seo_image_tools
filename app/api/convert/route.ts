import { NextRequest, NextResponse } from "next/server";
import { validateFile, getOutputMime, getOutputExtension } from "@/lib/fileValidation";
import { convertHeicToJpg } from "@/lib/converters/heicConverter";
import { convertRawToJpg, convertGeneric } from "@/lib/converters/rawConverter";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const quality = parseInt((formData.get("quality") as string) ?? "90");
    const format = ((formData.get("format") as string) ?? "jpeg").replace(
      "jpg",
      "jpeg"
    ) as "jpeg" | "png" | "webp" | "tiff";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const validation = validateFile(file.name, file.size, file.type);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

    let result: { buffer: Buffer; format: string; size: number };

    if (["heic", "heif"].includes(ext)) {
      result = await convertHeicToJpg(inputBuffer, { quality, format });
    } else if (["nef", "cr2", "arw", "dng", "raf", "orf"].includes(ext)) {
      result = await convertRawToJpg(inputBuffer, { quality, format });
    } else {
      result = await convertGeneric(inputBuffer, { quality, format });
    }

    const outputExt = getOutputExtension(format);
    const baseName = file.name.replace(/\.[^.]+$/, "");
    const outputName = `${baseName}.${outputExt}`;
    const mime = getOutputMime(format);

    return new NextResponse(result.buffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": mime,
        "Content-Disposition": `attachment; filename="${outputName}"`,
        "Content-Length": result.size.toString(),
        "X-Original-Size": file.size.toString(),
        "X-Output-Size": result.size.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Conversion error:", error);
    return NextResponse.json(
      { error: "Conversion failed. Please check the file and try again." },
      { status: 500 }
    );
  }
}
