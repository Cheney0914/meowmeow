import { NextResponse } from "next/server";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";
import { cats } from "@/data/cats";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const heicImageTypes = new Set(["image/heic", "image/heif"]);
const maxFileSize = 8 * 1024 * 1024;
const maxManifestWriteAttempts = 3;

export type UploadedCatPhoto = { id: string; catId: string; url: string; pathname: string; caption?: string; note?: string; location?: string; createdAt: string };
type ApiError = { error: string; code: string; details?: string };

const hasCat = (catId: string) => cats.some((cat) => cat.id === catId);
const manifestPathFor = (catId: string) => `cat-photos/${catId}/manifest.json`;
const errorResponse = (error: string, code: string, status: number, details?: string) => NextResponse.json({ error, code, ...(details ? { details } : {}) } satisfies ApiError, { status });
const errorDetails = (error: unknown) => error instanceof Error ? error.message : "Unknown storage error";

function safeFileName(name: string) { const baseName = name.replace(/\.[^.]+$/, "").toLowerCase(); return baseName.replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "photo"; }
function extensionFor(type: string) { return type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : "webp"; }
function asPhotos(value: unknown, catId: string): UploadedCatPhoto[] {
  if (!Array.isArray(value)) return [];
  return value.filter((photo): photo is UploadedCatPhoto => typeof photo === "object" && photo !== null && typeof (photo as UploadedCatPhoto).id === "string" && (photo as UploadedCatPhoto).catId === catId && typeof (photo as UploadedCatPhoto).url === "string" && typeof (photo as UploadedCatPhoto).pathname === "string" && typeof (photo as UploadedCatPhoto).createdAt === "string");
}

async function readManifest(catId: string, debug = false) {
  const pathname = manifestPathFor(catId);
  const result = await get(pathname, { access: "public", useCache: false });
  if (!result || result.statusCode !== 200) { if (debug) console.info("cat_photo_manifest_read", { catId, pathname, outcome: "missing" }); return { photos: [] as UploadedCatPhoto[], etag: undefined, exists: false }; }
  try {
    const photos = asPhotos(await new Response(result.stream).json(), catId);
    if (debug) console.info("cat_photo_manifest_read", { catId, pathname, outcome: "success", photoCount: photos.length });
    return { photos, etag: result.blob.etag, exists: true };
  } catch (error) { if (debug) console.error("cat_photo_manifest_read_failed", { catId, pathname, details: errorDetails(error) }); throw new Error("The uploaded-photo manifest is invalid."); }
}

async function appendToManifest(catId: string, photo: UploadedCatPhoto) {
  const pathname = manifestPathFor(catId);
  for (let attempt = 0; attempt < maxManifestWriteAttempts; attempt += 1) {
    const { photos, etag, exists } = await readManifest(catId, true);
    try {
      await put(pathname, JSON.stringify([...photos, photo]), { access: "public", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, ...(etag ? { ifMatch: etag } : {}) });
      console.info("cat_photo_manifest_write", { catId, pathname, outcome: "success", existed: exists, attempt: attempt + 1 });
      return;
    } catch (error) { console.error("cat_photo_manifest_write_failed", { catId, pathname, attempt: attempt + 1, details: errorDetails(error) }); if (error instanceof BlobPreconditionFailedError && attempt < maxManifestWriteAttempts - 1) continue; throw error; }
  }
}

export async function GET(request: Request) {
  const catId = new URL(request.url).searchParams.get("catId")?.trim();
  if (!catId || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
  try { return NextResponse.json({ photos: (await readManifest(catId)).photos }); }
  catch (error) { console.error("Unable to load cat photos", { catId, details: errorDetails(error) }); return errorResponse("Unable to load uploaded photos.", "MANIFEST_READ_FAILED", 500); }
}

export async function POST(request: Request) {
  console.info("cat_photo_upload_start", { hasBlobReadWriteToken: Boolean(process.env.BLOB_READ_WRITE_TOKEN) });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return errorResponse("Photo uploads are not configured. Please contact the site owner.", "BLOB_TOKEN_MISSING", 500);
  try {
    const formData = await request.formData(); const catId = formData.get("catId"); const file = formData.get("file");
    console.info("cat_photo_upload_received", { catId: typeof catId === "string" ? catId : undefined, fileName: file instanceof File ? file.name : undefined, fileType: file instanceof File ? file.type : undefined, fileSize: file instanceof File ? file.size : undefined });
    if (typeof catId !== "string" || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
    if (!(file instanceof File)) return errorResponse("An image file is required.", "FILE_MISSING", 400);
    const fileType = file.type.toLowerCase();
    if (heicImageTypes.has(fileType)) return errorResponse("HEIC photos are not supported yet. Please convert to JPG/PNG/WebP before uploading.", "HEIC_UNSUPPORTED", 400);
    if (!allowedImageTypes.has(fileType)) return errorResponse("Only JPEG, PNG, and WebP images are allowed.", "UNSUPPORTED_FILE_TYPE", 400);
    if (file.size > maxFileSize) return errorResponse("File is larger than 8MB. Please choose a smaller photo.", "FILE_TOO_LARGE", 400);
    if (file.size === 0) return errorResponse("The selected photo is empty. Please choose another photo.", "EMPTY_FILE", 400);
    const optionalText = (field: string) => { const value = formData.get(field); return typeof value === "string" && value.trim() ? value.trim() : null; };
    const pathname = `cat-photos/${catId}/${Date.now()}-${safeFileName(file.name)}.${extensionFor(fileType)}`;
    console.info("cat_photo_upload_path", { catId, pathname });
    const blob = await put(pathname, file, { access: "public", contentType: fileType, addRandomSuffix: false });
    console.info("cat_photo_image_put", { catId, pathname, outcome: "success" });
    const photo: UploadedCatPhoto = { id: crypto.randomUUID(), catId, url: blob.url, pathname: blob.pathname, createdAt: new Date().toISOString(), ...(optionalText("caption") ? { caption: optionalText("caption")! } : {}), ...(optionalText("note") ? { note: optionalText("note")! } : {}), ...(optionalText("location") ? { location: optionalText("location")! } : {}) };
    try { await appendToManifest(catId, photo); }
    catch (error) {
      console.error("cat_photo_manifest_append_failed", { catId, pathname, details: errorDetails(error) });
      try { await del(blob.url); console.info("cat_photo_image_rollback", { catId, pathname, outcome: "success" }); }
      catch (rollbackError) { console.error("cat_photo_image_rollback_failed", { catId, pathname, details: errorDetails(rollbackError) }); }
      return errorResponse("Manifest write failed. Please try again.", "MANIFEST_WRITE_FAILED", 500);
    }
    return NextResponse.json({ photo }, { status: 201 });
  } catch (error) { console.error("cat_photo_upload_failed", { details: errorDetails(error) }); return errorResponse("Upload failed. Please try again.", "UPLOAD_FAILED", 500); }
}
