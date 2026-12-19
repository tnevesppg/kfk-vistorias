/**
 * Photo attachments of the Orçamento form: limits shared by the browser (which shrinks the
 * photos before sending) and the Server Action (which enforces them again).
 */

export const MAX_FOTOS = 10;
/** Largest file the server accepts, after the browser has shrunk it. */
export const MAX_BYTES_FOTO = 5 * 1024 * 1024;
/** Largest sum of all photos; e-mail providers refuse messages above ~25 MB once encoded. */
export const MAX_BYTES_TOTAL = 12 * 1024 * 1024;
/** Largest file a visitor may pick, before shrinking (a phone photo is 3–8 MB). */
export const MAX_BYTES_ORIGINAL = 30 * 1024 * 1024;
/** Longest side, in pixels, of the photo the browser sends. */
export const LADO_MAXIMO = 1920;

export const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

const mb = (n: number) => `${Math.round(n / 1024 / 1024)} MB`;

/** The photos of a submission (empty file inputs come as a nameless, zero-byte file). */
export function fotosDe(fd: FormData): File[] {
  return fd.getAll("fotos").filter((f): f is File => typeof f !== "string" && f.size > 0);
}

/** Error for the photos of a submission, or null when they are fine. */
export function validarFotos(fotos: File[]): string | null {
  if (fotos.length > MAX_FOTOS) return `Envie no máximo ${MAX_FOTOS} fotos.`;
  if (fotos.some((f) => !TIPOS_FOTO.includes(f.type))) return "Envie apenas fotos nos formatos JPG, PNG, WebP ou HEIC.";
  if (fotos.some((f) => f.size > MAX_BYTES_FOTO)) return `Cada foto pode ter até ${mb(MAX_BYTES_FOTO)}.`;
  if (fotos.reduce((s, f) => s + f.size, 0) > MAX_BYTES_TOTAL) return `As fotos juntas podem ter até ${mb(MAX_BYTES_TOTAL)}.`;
  return null;
}

/** Magic numbers: the declared type is only a claim, so the server also looks at the first bytes. */
export function pareceFoto(b: Uint8Array): boolean {
  const eh = (...x: number[]) => x.every((v, i) => b[i] === v);
  return (
    eh(0xff, 0xd8, 0xff) || // jpeg
    eh(0x89, 0x50, 0x4e, 0x47) || // png
    (eh(0x52, 0x49, 0x46, 0x46) && b[8] === 0x57 && b[9] === 0x45) || // webp: RIFF....WE
    (b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) // heic/heif: ....ftyp
  );
}

/**
 * Shrinks a photo in the browser: scaled so its longest side is at most LADO_MAXIMO and re-saved
 * as JPEG. Falls back to the original when the browser cannot decode it (HEIC outside Safari).
 */
export async function reduzirFoto(arquivo: File): Promise<File> {
  try {
    const img = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
    const escala = Math.min(1, LADO_MAXIMO / Math.max(img.width, img.height));
    const w = Math.round(img.width * escala);
    const h = Math.round(img.height * escala);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return arquivo;
    ctx.fillStyle = "#fff"; // PNG transparency would turn black in JPEG
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    img.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.82));
    if (!blob || (blob.size >= arquivo.size && escala === 1 && arquivo.type === "image/jpeg")) return arquivo;
    return new File([blob], arquivo.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg", lastModified: Date.now() });
  } catch {
    return arquivo;
  }
}
