"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CatPhoto } from "@/data/catGallery";
import { PixelButton, PixelPanel } from "@/components/PixelUI";
import styles from "./CatFieldGallery.module.css";

const maxBatchSize = 10;
const maxOriginalFileSize = 12 * 1024 * 1024;
const targetFileSize = 2 * 1024 * 1024;
const uploadPasscodeStorageKey = "mewmew-field-gallery-upload-passcode";
const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const heicImageTypes = new Set(["image/heic", "image/heif"]);

type UploadedPhoto = { id: string; catId: string; url: string; caption?: string; note?: string; location?: string; createdAt: string };
type UploadError = { error?: unknown; code?: unknown };
type QueueStatus = "pending" | "uploading" | "saved" | "failed";
type QueuePhoto = { id: string; file: File; status: QueueStatus; error?: string };

const displayDate = (date: string) => new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(date));
const toGalleryPhoto = (photo: UploadedPhoto): CatPhoto => ({ id: photo.id, catId: photo.catId, src: photo.url, caption: photo.caption || "Field observation", date: displayDate(photo.createdAt), observedAt: photo.createdAt, location: photo.location, note: photo.note, thumbnailFit: "cover", uploaded: true });
const timestampFor = (photo: CatPhoto) => Date.parse(photo.observedAt ?? photo.date);
const queueId = () => crypto.randomUUID();

function errorMessageFor(payload: UploadError) {
  if (typeof payload.error === "string") return payload.error;
  if (payload.code === "BLOB_TOKEN_MISSING") return "Photo uploads are not configured. Please contact the site owner.";
  if (payload.code === "HEIC_UNSUPPORTED") return "HEIC photos are not supported yet. Please convert to JPG/PNG/WebP before uploading.";
  if (payload.code === "FILE_TOO_LARGE") return "File is larger than 12MB. Please choose a smaller photo.";
  if (payload.code === "MANIFEST_WRITE_FAILED") return "Manifest write failed. Please try again.";
  return "Upload failed. Please try again.";
}

function sourceError(file: File) {
  const type = file.type.toLowerCase();
  if (heicImageTypes.has(type)) return "HEIC/HEIF is not supported.";
  if (!allowedImageTypes.has(type)) return "Only JPEG, PNG, and WebP images are allowed.";
  if (file.size > maxOriginalFileSize) return "Original file is larger than 12MB.";
  return undefined;
}

function canvasBlob(canvas: HTMLCanvasElement, type: "image/jpeg" | "image/webp", quality: number) {
  return new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Unable to compress image.")), type, quality));
}

async function compressImage(file: File) {
  const sourceUrl = URL.createObjectURL(file);
  const image = new Image();
  try {
    await new Promise<void>((resolve, reject) => { image.onload = () => resolve(); image.onerror = () => reject(new Error("Unable to read image.")); image.src = sourceUrl; });
    const scale = Math.min(1, 1600 / image.naturalWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Unable to prepare image compression.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const outputType = file.type === "image/webp" ? "image/webp" : "image/jpeg";
    let quality = 0.82;
    let compressed = await canvasBlob(canvas, outputType, quality);
    while (compressed.size > targetFileSize && quality > 0.5) {
      quality = Math.max(0.5, quality - 0.08);
      compressed = await canvasBlob(canvas, outputType, quality);
    }
    const extension = outputType === "image/webp" ? "webp" : "jpg";
    const baseName = file.name.replace(/\.[^.]+$/, "") || "field-photo";
    return new File([compressed], `${baseName}.${extension}`, { type: outputType, lastModified: file.lastModified });
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
}

export function CatFieldGallery({ catId, photos }: { catId: string; photos: CatPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [swipeStart, setSwipeStart] = useState<number | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<CatPhoto[]>([]);
  const [queue, setQueue] = useState<QueuePhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingDetails, setIsSavingDetails] = useState(false);
  const [editCaption, setEditCaption] = useState("");
  const [editNote, setEditNote] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [uploadPasscode, setUploadPasscode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const allPhotos = [...photos, ...uploadedPhotos];
  const activePhoto = activeIndex === null ? null : allPhotos[activeIndex];
  const gallerySummary = useMemo(() => {
    const latestTimestamp = allPhotos.reduce<number | null>((latest, photo) => {
      const timestamp = timestampFor(photo);
      return Number.isNaN(timestamp) ? latest : latest === null ? timestamp : Math.max(latest, timestamp);
    }, null);
    return { sightings: allPhotos.length, lastSeen: latestTimestamp === null ? "Not recorded yet" : displayDate(new Date(latestTimestamp).toISOString()) };
  }, [allPhotos]);

  const updateQueue = (id: string, update: Partial<QueuePhoto>) => setQueue((current) => current.map((item) => item.id === id ? { ...item, ...update } : item));
  const close = () => { setActiveIndex(null); setIsEditing(false); };
  const previous = () => { setIsEditing(false); setActiveIndex((index) => index === null ? null : (index - 1 + allPhotos.length) % allPhotos.length); };
  const next = () => { setIsEditing(false); setActiveIndex((index) => index === null ? null : (index + 1) % allPhotos.length); };

  const loadUploadedPhotos = async (preserveExisting = false) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/cat-photos?catId=${encodeURIComponent(catId)}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to load uploaded photos.");
      const loadedPhotos = (payload.photos as UploadedPhoto[]).map(toGalleryPhoto);
      setUploadedPhotos((current) => preserveExisting ? [...loadedPhotos, ...current.filter((photo) => !loadedPhotos.some((loaded) => loaded.id === photo.id))] : loadedPhotos);
    } catch { setMessage("Uploaded photos could not be loaded right now.");
    } finally { setIsLoading(false); }
  };

  useEffect(() => { void loadUploadedPhotos(); }, [catId]);
  useEffect(() => { setUploadPasscode(window.sessionStorage.getItem(uploadPasscodeStorageKey) ?? ""); }, []);
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") close(); if (event.key === "ArrowLeft") previous(); if (event.key === "ArrowRight") next(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, allPhotos.length]);

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    const selected = files.slice(0, maxBatchSize).map((file) => ({ id: queueId(), file, status: sourceError(file) ? "failed" as const : "pending" as const, error: sourceError(file) }));
    setQueue(selected);
    setMessage(files.length > maxBatchSize ? "Only the first 10 photos were selected." : selected.length ? `${selected.length} photo${selected.length === 1 ? "" : "s"} selected.` : null);
  };

  const uploadPhotos = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const pending = queue.filter((item) => item.status === "pending");
    if (!pending.length) { setMessage(queue.length ? "No eligible photos are ready to upload." : "Choose photos to upload."); return; }
    setIsUploading(true); setMessage(null);
    const saved: CatPhoto[] = [];
    let failed = queue.filter((item) => item.status === "failed").length;
    for (const item of pending) {
      updateQueue(item.id, { status: "uploading", error: undefined });
      try {
        const compressed = await compressImage(item.file);
        const formData = new FormData(form);
        formData.set("catId", catId);
        formData.set("file", compressed);
        formData.set("uploadPasscode", uploadPasscode);
        const response = await fetch("/api/cat-photos", { method: "POST", body: formData });
        const payload = await response.json().catch(() => ({})) as UploadError & { photo?: UploadedPhoto };
        if (!response.ok || !payload.photo) throw new Error(errorMessageFor(payload));
        saved.push(toGalleryPhoto(payload.photo));
        updateQueue(item.id, { status: "saved" });
      } catch (error) {
        failed += 1;
        updateQueue(item.id, { status: "failed", error: error instanceof Error ? error.message : "Upload failed. Please try again." });
      }
    }
    if (saved.length) setUploadedPhotos((current) => [...saved, ...current.filter((photo) => !saved.some((created) => created.id === photo.id))]);
    if (saved.length && uploadPasscode) window.sessionStorage.setItem(uploadPasscodeStorageKey, uploadPasscode);
    form.reset();
    setMessage(`${saved.length} photo${saved.length === 1 ? "" : "s"} saved, ${failed} failed.`);
    await loadUploadedPhotos(saved.length > 0);
    setIsUploading(false);
  };

  const deleteActivePhoto = async () => {
    if (!activePhoto?.uploaded || !window.confirm("Delete this field photo?")) return;
    setIsDeleting(true);
    try {
      const response = await fetch("/api/cat-photos", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ catId, photoId: activePhoto.id, uploadPasscode }) });
      const payload = await response.json().catch(() => ({})) as UploadError;
      if (!response.ok) throw new Error(errorMessageFor(payload));
      close();
      setUploadedPhotos((current) => current.filter((photo) => photo.id !== activePhoto.id));
      await loadUploadedPhotos();
      setMessage("Photo deleted from field gallery.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to delete this field photo. Please try again.");
    } finally { setIsDeleting(false); }
  };

  const startEditing = () => {
    if (!activePhoto?.uploaded) return;
    setEditCaption(activePhoto.caption === "Field observation" ? "" : activePhoto.caption);
    setEditNote(activePhoto.note ?? "");
    setEditLocation(activePhoto.location ?? "");
    setIsEditing(true);
  };

  const saveDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!activePhoto?.uploaded) return;
    setIsSavingDetails(true);
    try {
      const response = await fetch("/api/cat-photos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catId, photoId: activePhoto.id, caption: editCaption, note: editNote, location: editLocation, uploadPasscode }),
      });
      const payload = await response.json().catch(() => ({})) as UploadError & { photo?: UploadedPhoto };
      if (!response.ok || !payload.photo) throw new Error(errorMessageFor(payload));
      const updatedPhoto = toGalleryPhoto(payload.photo);
      setUploadedPhotos((current) => current.map((photo) => photo.id === updatedPhoto.id ? updatedPhoto : photo));
      setIsEditing(false);
      await loadUploadedPhotos(true);
      setMessage("Photo details updated.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to update photo details. Please try again.");
    } finally { setIsSavingDetails(false); }
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart === null) return;
    const delta = event.clientX - swipeStart;
    if (delta > 50) previous();
    if (delta < -50) next();
    setSwipeStart(null);
  };

  return (
    <PixelPanel className={`${styles.gallery} profile-section`} title="FIELD GALLERY" tone="surface">
      <h2>Field Gallery</h2>
      <p className={styles.intro}>Ecological observation log.</p>
      <div className={styles.summary}><p>Observation records: <strong>{gallerySummary.sightings} sightings</strong></p><p>Last seen: <strong>{gallerySummary.lastSeen}</strong></p></div>
      {isLoading && allPhotos.length === 0 ? <p className={styles.empty}>Loading field photos…</p> : allPhotos.length === 0 ? <div><p className={styles.empty}><strong>No field photos yet.</strong></p><p className={styles.empty}>Upload the first observation photo for this cat.</p></div> : null}
      <form className={styles.upload} onSubmit={uploadPhotos}>
        <input ref={fileInputRef} className={styles.fileInput} type="file" name="file" multiple accept="image/jpeg,image/png,image/webp" onChange={onFileChange} />
        <div className={styles.uploadFields}><input name="caption" maxLength={160} placeholder="Caption (optional)" aria-label="Photo caption" /><input name="note" maxLength={300} placeholder="Note (optional)" aria-label="Photo note" /><label className={styles.passcodeLabel}>Upload code<input name="uploadPasscode" type="password" value={uploadPasscode} onChange={(event) => setUploadPasscode(event.target.value)} aria-label="Upload code" autoComplete="off" /></label></div>
        <div className={styles.uploadActions}><PixelButton type="button" variant="yellow" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>Upload Photo</PixelButton><PixelButton type="submit" variant="mint" disabled={isUploading}>{isUploading ? "Uploading…" : "Save"}</PixelButton></div>
        {queue.length > 0 && <div className={styles.queue} aria-live="polite"><p>{queue.length} photo{queue.length === 1 ? "" : "s"} selected.</p><ul>{queue.map((item) => <li key={item.id}><span>{item.file.name}</span><strong data-status={item.status}>{item.status}</strong>{item.error && <small>{item.error}</small>}</li>)}</ul></div>}
        {message && <p className={styles.message} role="status">{message}</p>}
      </form>
      {allPhotos.length > 0 && <div className={styles.grid}>{allPhotos.map((photo, index) => <button className={styles.thumbnail} key={photo.id} type="button" onClick={() => setActiveIndex(index)} aria-label={`View observation: ${photo.caption}`}><img className={photo.thumbnailFit === "cover" ? styles.uploadedImage : undefined} src={photo.src} alt={photo.caption} /></button>)}</div>}
      {activePhoto && <div className={styles.viewer} role="dialog" aria-modal="true" aria-label="Field observation photo viewer"><div className={styles.viewerHeader}>{activePhoto.uploaded && <><button className={styles.edit} type="button" onClick={startEditing} disabled={isDeleting || isSavingDetails}>{isEditing ? "Editing" : "Edit details"}</button><button className={styles.delete} type="button" onClick={deleteActivePhoto} disabled={isDeleting || isSavingDetails}>{isDeleting ? "Deleting…" : "Delete"}</button></>}<button className={styles.close} type="button" onClick={close} aria-label="Close viewer"><X size={20} /></button></div><div className={styles.imageArea} onPointerDown={(event) => setSwipeStart(event.clientX)} onPointerUp={onPointerUp}><button className={styles.nav} type="button" onClick={previous} aria-label="Previous image"><ChevronLeft size={24} /></button><img className={styles.image} src={activePhoto.src} alt={activePhoto.caption} draggable={false} /><button className={styles.nav} type="button" onClick={next} aria-label="Next image"><ChevronRight size={24} /></button></div><div className={styles.viewerInfo}>{isEditing && activePhoto.uploaded ? <form className={styles.editForm} onSubmit={saveDetails}><input value={editCaption} maxLength={160} onChange={(event) => setEditCaption(event.target.value)} placeholder="Caption" aria-label="Photo caption" /><input value={editLocation} maxLength={160} onChange={(event) => setEditLocation(event.target.value)} placeholder="Location" aria-label="Photo location" /><textarea value={editNote} maxLength={300} onChange={(event) => setEditNote(event.target.value)} placeholder="Note" aria-label="Photo note" /><div><button className={styles.edit} type="submit" disabled={isSavingDetails}>{isSavingDetails ? "Saving…" : "Save details"}</button><button className={styles.edit} type="button" onClick={() => setIsEditing(false)} disabled={isSavingDetails}>Cancel</button></div></form> : <><p className={styles.caption}>{activePhoto.caption}</p><p className={styles.details}>{activePhoto.date}{activePhoto.location ? ` · ${activePhoto.location}` : ""}</p>{activePhoto.note && <p className={styles.details}>{activePhoto.note}</p>}</>}</div></div>}
    </PixelPanel>
  );
}
