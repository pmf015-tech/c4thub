/**
 * Client-side image compression for storing thumbnails as data URLs in
 * localStorage-backed catalog (Phase 2). For production, upload to Supabase Storage instead.
 */

const DEFAULT_MAX_WIDTH = 960;
const DEFAULT_JPEG_QUALITY = 0.82;
const DEFAULT_MAX_BYTES = 1_200_000;

export type CompressResult =
  | { ok: true; dataUrl: string }
  | { ok: false; error: string };

export async function fileToCompressedDataUrl(
  file: File,
  options?: {
    maxWidth?: number;
    jpegQuality?: number;
    maxBytes?: number;
  },
): Promise<CompressResult> {
  if (!file.type.startsWith("image/")) {
    return { ok: false, error: "Please choose an image file." };
  }

  const maxWidth = options?.maxWidth ?? DEFAULT_MAX_WIDTH;
  const quality = options?.jpegQuality ?? DEFAULT_JPEG_QUALITY;
  const maxBytes = options?.maxBytes ?? DEFAULT_MAX_BYTES;

  const bitmap = await readFileToImageBitmap(file);

  const { width, height } = scaleDimensions(bitmap.width, bitmap.height, maxWidth);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { ok: false, error: "Could not process image." };

  ctx.drawImage(bitmap, 0, 0, width, height);

  let dataUrl = canvas.toDataURL("image/jpeg", quality);

  if (dataUrl.length > maxBytes * 1.37) {
    dataUrl = canvas.toDataURL("image/jpeg", Math.max(0.5, quality - 0.15));
  }

  if (dataUrl.length > maxBytes * 1.37) {
    return {
      ok: false,
      error:
        "Image still too large after compression. Try a smaller file or use an image URL instead.",
    };
  }

  return { ok: true, dataUrl };
}

function readFileToImageBitmap(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file);
}

function scaleDimensions(
  w: number,
  h: number,
  maxWidth: number,
): { width: number; height: number } {
  if (w <= maxWidth) return { width: w, height: h };
  const ratio = maxWidth / w;
  return {
    width: Math.round(w * ratio),
    height: Math.round(h * ratio),
  };
}
