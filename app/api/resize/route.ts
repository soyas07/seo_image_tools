import { NextRequest, NextResponse } from "next/server";
import { validateFile, getOutputMime, getOutputExtension } from "@/lib/fileValidation";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const sharp = (await import("sharp")).default;
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const width = parseInt((formData.get("width") as string) ?? "0") || undefined;
    const height = parseInt((formData.get("height") as string) ?? "0") || undefined;
    const fit = (formData.get("fit") as string) ?? "inside";
    const format = ((formData.get("format") as string) ?? "jpeg").replace("jpg", "jpeg") as "jpeg" | "png" | "webp";
    const quality = parseInt((formData.get("quality") as string) ?? "90");

    if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    if (!width && !height) return NextResponse.json({ error: "Provide at least one dimension." }, { status: 400 });

    const v = validateFile(file.name, file.size, file.type);
    if (!v.valid) return NextResponse.json({ error: v.error }, { status: 400 });

    const buf = Buffer.from(await file.arrayBuffer());
    const pipeline = sharp(buf).rotate().resize({
      width,
      height,
      fit: fit as "inside" | "outside" | "cover" | "contain" | "fill",
      withoutEnlargement: true,
    }).withMetadata();

    let out: Buffer;
    if (format === "jpeg") out = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
    else if (format === "png") out = await pipeline.png({ compressionLevel: 7 }).toBuffer();
    else out = await pipeline.webp({ quality }).toBuffer();

    const ext = getOutputExtension(format);
    const baseName = file.name.replace(/\.[^.]+$/, "");

    return new NextResponse(out as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": getOutputMime(format),
        "Content-Disposition": `attachment; filename="${baseName}_resized.${ext}"`,
        "Content-Length": out.length.toString(),
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Resize error:", error);
    return NextResponse.json({ error: "Resize failed. Please try again." }, { status: 500 });
  }
}
