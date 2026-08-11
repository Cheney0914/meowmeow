import { NextResponse } from "next/server";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";
import { cats } from "@/data/cats";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const heicImageTypes = new Set(["image/heic", "image/heif"]);
const maxFileSize = 12 * 1024 * 1024;
const maxManifestWriteAttempts = 3;

export type UploadedCatPhoto = { id: string; catId: string; url: string; pathname: string; caption?: string; note?: string; location?: string; createdAt: string };
type ApiError = { error: string; code: string; details?: string };

class ManifestReadError extends Error {}
class ManifestWriteError extends Error {}

const hasCat = (catId: string) => cats.some((cat) => cat.id === catId);
const manifestPathFor = (catId: string) => `cat-photos/${catId}/manifest.json`;
const errorResponse = (error: string, code: string, status: number, details?: string) => NextResponse.json({ error, code, ...(details ? { details } : {}) } satisfies ApiError, { status });
const errorDetails = (error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown storage error";
  return message
    .replace(/\b(Bearer|Basic)\s+\S+/gi, "$1 [redacted]")
    .replace(/\b(token|authorization|secret|password)\s*[:=]\s*\S+/gi, "$1=[redacted]");
};

function safeFileName(name: string) { const baseName = name.replace(/\.[^.]+$/, "").toLowerCase(); return baseName.replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "photo"; }
function extensionFor(type: string) { return type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : "webp"; }
function asPhotos(value: unknown, catId: string): UploadedCatPhoto[] {
  if (!Array.isArray(value)) return [];
  return value.filter((photo): photo is UploadedCatPhoto => typeof photo === "object" && photo !== null && typeof (photo as UploadedCatPhoto).id === "string" && (photo as UploadedCatPhoto).catId === catId && typeof (photo as UploadedCatPhoto).url === "string" && typeof (photo as UploadedCatPhoto).pathname === "string" && typeof (photo as UploadedCatPhoto).createdAt === "string");
}

async function readManifest(catId: string, blobToken: string, debug = false) {
  const pathname = manifestPathFor(catId);
  try {
    const result = await get(pathname, { access: "public", token: blobToken, useCache: false });
    if (!result || result.statusCode !== 200) { if (debug) console.info("cat_photo_manifest_read", { catId, pathname, outcome: "missing" }); return { photos: [] as UploadedCatPhoto[], etag: undefined, exists: false }; }
    const photos = asPhotos(await new Response(result.stream).json(), catId);
    if (debug) console.info("cat_photo_manifest_read", { catId, pathname, outcome: "success", photoCount: photos.length });
    return { photos, etag: result.blob.etag, exists: true };
  } catch (error) {
    const details = errorDetails(error);
    if (debug) console.error("cat_photo_manifest_read_failed", { catId, pathname, details });
    throw new ManifestReadError(details);
  }
}

async function appendToManifest(catId: string, photo: UploadedCatPhoto, blobToken: string) {
  const pathname = manifestPathFor(catId);
  for (let attempt = 0; attempt < maxManifestWriteAttempts; attempt += 1) {
    const { photos, etag, exists } = await readManifest(catId, blobToken, true);
    try {
      await put(pathname, JSON.stringify([...photos, photo]), { access: "public", token: blobToken, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, ...(etag ? { ifMatch: etag } : {}) });
      console.info("cat_photo_manifest_write", { catId, pathname, outcome: "success", existed: exists, attempt: attempt + 1 });
      return;
    } catch (error) {
      const details = errorDetails(error);
      console.error("cat_photo_manifest_write_failed", { catId, pathname, attempt: attempt + 1, details });
      if (error instanceof BlobPreconditionFailedError && attempt < maxManifestWriteAttempts - 1) continue;
      throw new ManifestWriteError(details);
    }
  }
}

async function removeFromManifest(catId: string, photoId: string, blobToken: string) {
  const pathname = manifestPathFor(catId);
  for (let attempt = 0; attempt < maxManifestWriteAttempts; attempt += 1) {
    const { photos, etag } = await readManifest(catId, blobToken, true);
    const remainingPhotos = photos.filter((photo) => photo.id !== photoId);
    if (remainingPhotos.length === photos.length) return;
    try {
      await put(pathname, JSON.stringify(remainingPhotos), {
        access: "public", token: blobToken, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, ...(etag ? { ifMatch: etag } : {}),
      });
      console.info("cat_photo_manifest_delete", { catId, pathname, photoId, outcome: "success", attempt: attempt + 1 });
      return;
    } catch (error) {
      console.error("cat_photo_manifest_delete_failed", { catId, pathname, photoId, attempt: attempt + 1, details: errorDetails(error) });
      if (error instanceof BlobPreconditionFailedError && attempt < maxManifestWriteAttempts - 1) continue;
      throw error;
    }
  }
}

async function updateManifestPhoto(catId: string, photoId: string, updates: { caption?: unknown; note?: unknown; location?: unknown }, blobToken: string) {
  const pathname = manifestPathFor(catId);
  for (let attempt = 0; attempt < maxManifestWriteAttempts; attempt += 1) {
    const { photos, etag } = await readManifest(catId, blobToken, true);
    const index = photos.findIndex((photo) => photo.id === photoId);
    if (index === -1) return null;
    const existing = photos[index];
    const optionalField = (value: unknown, field: "caption" | "note" | "location") => {
      if (typeof value !== "string") return {};
      const cleaned = value.trim();
      return cleaned ? { [field]: cleaned } : { [field]: undefined };
    };
    const updated = {
      ...existing,
      ...optionalField(updates.caption, "caption"),
      ...optionalField(updates.note, "note"),
      ...optionalField(updates.location, "location"),
    } as UploadedCatPhoto;
    const nextPhotos = [...photos];
    nextPhotos[index] = updated;
    try {
      await put(pathname, JSON.stringify(nextPhotos), {
        access: "public", token: blobToken, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, ...(etag ? { ifMatch: etag } : {}),
      });
      console.info("cat_photo_manifest_patch", { catId, photoId, outcome: "success", attempt: attempt + 1 });
      return updated;
    } catch (error) {
      console.error("cat_photo_manifest_patch_failed", { catId, photoId, attempt: attempt + 1, details: errorDetails(error) });
      if (error instanceof BlobPreconditionFailedError && attempt < maxManifestWriteAttempts - 1) continue;
      throw error;
    }
  }
  return null;
}

export async function GET(request: Request) {
  const catId = new URL(request.url).searchParams.get("catId")?.trim();
  if (!catId || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
  const blobToken = process.env.MEWMEW_BLOB_READ_WRITE_TOKEN;
  if (!blobToken) return errorResponse("Photo uploads are not configured. Please contact the site owner.", "MEWMEW_BLOB_TOKEN_MISSING", 500);
  try { return NextResponse.json({ photos: (await readManifest(catId, blobToken)).photos }); }
  catch (error) { console.error("Unable to load cat photos", { catId, details: errorDetails(error) }); return errorResponse("Unable to load uploaded photos.", "MANIFEST_READ_FAILED", 500); }
}

// TODO: Re-enable MEWMEW_UPLOAD_PASSCODE after production upload is stable.
export async function POST(request: Request) {
  const blobToken = process.env.MEWMEW_BLOB_READ_WRITE_TOKEN;
  try {
    const formData = await request.formData();
    const catId = formData.get("catId");
    const file = formData.get("file");
    const submittedUploadPasscode = formData.get("uploadPasscode");
    console.info("cat_photo_upload_config", {
      hasMewMewBlobToken: Boolean(blobToken),
      hasUploadPasscodeEnv: Boolean(process.env.MEWMEW_UPLOAD_PASSCODE),
      hasSubmittedUploadPasscode: typeof submittedUploadPasscode === "string" && submittedUploadPasscode.length > 0,
      isProduction: process.env.NODE_ENV === "production",
    });
    if (!blobToken) return errorResponse("Photo uploads are not configured. Please contact the site owner.", "MEWMEW_BLOB_TOKEN_MISSING", 500);
    console.info("cat_photo_upload_received", { catId: typeof catId === "string" ? catId : undefined, fileName: file instanceof File ? file.name : undefined, fileType: file instanceof File ? file.type : undefined, fileSize: file instanceof File ? file.size : undefined });
    if (typeof catId !== "string" || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
    if (!(file instanceof File)) return errorResponse("An image file is required.", "FILE_MISSING", 400);
    const fileType = file.type.toLowerCase();
    if (heicImageTypes.has(fileType)) return errorResponse("HEIC photos are not supported yet. Please convert to JPG/PNG/WebP before uploading.", "HEIC_UNSUPPORTED", 400);
    if (!allowedImageTypes.has(fileType)) return errorResponse("Only JPEG, PNG, and WebP images are allowed.", "UNSUPPORTED_FILE_TYPE", 400);
    if (file.size > maxFileSize) return errorResponse("File is larger than 12MB. Please choose a smaller photo.", "FILE_TOO_LARGE", 400);
    if (file.size === 0) return errorResponse("The selected photo is empty. Please choose another photo.", "EMPTY_FILE", 400);
    const optionalText = (field: string) => { const value = formData.get(field); return typeof value === "string" && value.trim() ? value.trim() : null; };
    const pathname = `cat-photos/${catId}/${Date.now()}-${safeFileName(file.name)}.${extensionFor(fileType)}`;
    console.info("cat_photo_upload_path", { catId, pathname });
    let blob;
    try {
      blob = await put(pathname, file, { access: "public", token: blobToken, contentType: fileType, addRandomSuffix: false });
    } catch (error) {
      const details = errorDetails(error);
      console.error("cat_photo_image_put_failed", { catId, pathname, details });
      return errorResponse("Image upload failed. Please try again.", "IMAGE_UPLOAD_FAILED", 500, details);
    }
    console.info("cat_photo_image_put", { catId, pathname, outcome: "success" });
    const photo: UploadedCatPhoto = { id: crypto.randomUUID(), catId, url: blob.url, pathname: blob.pathname, createdAt: new Date().toISOString(), ...(optionalText("caption") ? { caption: optionalText("caption")! } : {}), ...(optionalText("note") ? { note: optionalText("note")! } : {}), ...(optionalText("location") ? { location: optionalText("location")! } : {}) };
    try { await appendToManifest(catId, photo, blobToken); }
    catch (error) {
      const details = errorDetails(error);
      const manifestReadFailed = error instanceof ManifestReadError;
      console.error("cat_photo_manifest_append_failed", { catId, pathname, details, manifestReadFailed });
      try { await del(blob.url, { token: blobToken }); console.info("cat_photo_image_rollback", { catId, pathname, outcome: "success" }); }
      catch (rollbackError) { console.error("cat_photo_image_rollback_failed", { catId, pathname, details: errorDetails(rollbackError) }); }
      if (manifestReadFailed) return errorResponse("Manifest read failed. Please try again.", "MANIFEST_READ_FAILED", 500, details);
      return errorResponse("Manifest write failed. Please try again.", "MANIFEST_WRITE_FAILED", 500, details);
    }
    return NextResponse.json({ photo }, { status: 201 });
  } catch (error) {
    const details = errorDetails(error);
    console.error("cat_photo_upload_failed", { details });
    return errorResponse("Upload failed. Please try again.", "UNKNOWN_UPLOAD_FAILED", 500, details);
  }
}

export async function DELETE(request: Request) {
  const blobToken = process.env.MEWMEW_BLOB_READ_WRITE_TOKEN;
  if (!blobToken) return errorResponse("Photo uploads are not configured. Please contact the site owner.", "MEWMEW_BLOB_TOKEN_MISSING", 500);

  let body: { catId?: unknown; photoId?: unknown };
  try { body = await request.json(); }
  catch (error) { return errorResponse("Unable to process the delete request.", "UNKNOWN_DELETE_FAILED", 400, errorDetails(error)); }

  const catId = typeof body.catId === "string" ? body.catId : "";
  const photoId = typeof body.photoId === "string" ? body.photoId : "";
  if (!catId || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
  if (!photoId) return errorResponse("Photo not found.", "PHOTO_NOT_FOUND", 404);

  try {
    const { photos } = await readManifest(catId, blobToken, true);
    const photo = photos.find((entry) => entry.id === photoId);
    if (!photo || photo.catId !== catId) return errorResponse("Photo not found.", "PHOTO_NOT_FOUND", 404);
    const catPhotoPrefix = `cat-photos/${catId}/`;
    if (!photo.pathname || !photo.pathname.startsWith(catPhotoPrefix) || photo.pathname === manifestPathFor(catId)) {
      return errorResponse("This photo has an invalid storage path.", "INVALID_PHOTO_PATH", 400);
    }

    try {
      await del(photo.pathname, { token: blobToken });
      console.info("cat_photo_blob_delete", { catId, photoId, pathname: photo.pathname, outcome: "success" });
    } catch (error) {
      const details = errorDetails(error);
      console.error("cat_photo_blob_delete_failed", { catId, photoId, pathname: photo.pathname, details });
      return errorResponse("Unable to delete the photo file. Please try again.", "BLOB_DELETE_FAILED", 500, details);
    }

    try { await removeFromManifest(catId, photoId, blobToken); }
    catch (error) {
      const details = errorDetails(error);
      console.error("cat_photo_manifest_remove_failed", { catId, photoId, details });
      return errorResponse("Manifest write failed. Please try again.", "MANIFEST_WRITE_FAILED", 500, details);
    }
    return NextResponse.json({ ok: true, deletedPhotoId: photoId });
  } catch (error) {
    const details = errorDetails(error);
    console.error("cat_photo_delete_failed", { catId, photoId, details });
    return errorResponse("Unable to delete this field photo. Please try again.", "UNKNOWN_DELETE_FAILED", 500, details);
  }
}

export async function PATCH(request: Request) {
  const blobToken = process.env.MEWMEW_BLOB_READ_WRITE_TOKEN;
  if (!blobToken) return errorResponse("Photo uploads are not configured. Please contact the site owner.", "MEWMEW_BLOB_TOKEN_MISSING", 500);

  let body: { catId?: unknown; photoId?: unknown; caption?: unknown; note?: unknown; location?: unknown; uploadPasscode?: unknown };
  try { body = await request.json(); }
  catch { return errorResponse("A valid edit request is required.", "INVALID_EDIT_REQUEST", 400); }

  const catId = typeof body.catId === "string" ? body.catId : "";
  const photoId = typeof body.photoId === "string" ? body.photoId : "";
  if (!catId || !hasCat(catId)) return errorResponse("A valid catId is required.", "INVALID_CAT_ID", 400);
  if (!photoId) return errorResponse("A valid photoId is required.", "INVALID_PHOTO_ID", 400);

  try {
    const photo = await updateManifestPhoto(catId, photoId, body, blobToken);
    if (!photo) return errorResponse("This uploaded photo was not found.", "PHOTO_NOT_FOUND", 404);
    return NextResponse.json({ photo });
  } catch (error) {
    console.error("cat_photo_patch_failed", { catId, photoId, details: errorDetails(error) });
    return errorResponse("Unable to update photo details. Please try again.", "PATCH_FAILED", 500);
  }
}
