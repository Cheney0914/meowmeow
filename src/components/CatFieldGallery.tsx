"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CatPhoto } from "@/data/catGallery";
import { PixelButton, PixelPanel } from "@/components/PixelUI";
import styles from "./CatFieldGallery.module.css";

type UploadedPhoto = { id: string; catId: string; url: string; caption?: string; note?: string; location?: string; createdAt: string };
type UploadError = { error?: unknown; code?: unknown; details?: unknown };

const displayDate = (date: string) => new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(date));
const toGalleryPhoto = (photo: UploadedPhoto): CatPhoto => ({ id: photo.id, catId: photo.catId, src: photo.url, caption: photo.caption || "Field observation", date: displayDate(photo.createdAt), observedAt: photo.createdAt, location: photo.location, note: photo.note, thumbnailFit: "cover" });
const timestampFor = (photo: CatPhoto) => Date.parse(photo.observedAt ?? photo.date);

function errorMessageFor(payload: UploadError) {
  if (typeof payload.error === "string") return payload.error;
  if (payload.code === "BLOB_TOKEN_MISSING") return "Photo uploads are not configured. Please contact the site owner.";
  if (payload.code === "HEIC_UNSUPPORTED") return "HEIC photos are not supported yet. Please convert to JPG/PNG/WebP before uploading.";
  if (payload.code === "FILE_TOO_LARGE") return "File is larger than 8MB. Please choose a smaller photo.";
  if (payload.code === "MANIFEST_WRITE_FAILED") return "Manifest write failed. Please try again.";
  return "Upload failed. Please try again.";
}

export function CatFieldGallery({ catId, photos }: { catId: string; photos: CatPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [swipeStart, setSwipeStart] = useState<number | null>(null);
  const [uploadedPhotos, setUploadedPhotos] = useState<CatPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const allPhotos = [...photos, ...uploadedPhotos];
  const activePhoto = activeIndex === null ? null : allPhotos[activeIndex];
  const gallerySummary = useMemo(() => {
    const latestTimestamp = allPhotos.reduce<number | null>((latest, photo) => {
      const timestamp = timestampFor(photo);
      return Number.isNaN(timestamp) ? latest : latest === null ? timestamp : Math.max(latest, timestamp);
    }, null);
    return {
      sightings: allPhotos.length,
      lastSeen: latestTimestamp === null ? "Not recorded yet" : displayDate(new Date(latestTimestamp).toISOString()),
    };
  }, [allPhotos]);

  const close = () => setActiveIndex(null);
  const previous = () => setActiveIndex((index) => index === null ? null : (index - 1 + allPhotos.length) % allPhotos.length);
  const next = () => setActiveIndex((index) => index === null ? null : (index + 1) % allPhotos.length);

  const loadUploadedPhotos = async (preserveExisting = false) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/cat-photos?catId=${encodeURIComponent(catId)}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to load uploaded photos.");
      const loadedPhotos = (payload.photos as UploadedPhoto[]).map(toGalleryPhoto);
      setUploadedPhotos((current) => preserveExisting && loadedPhotos.length === 0 && current.length > 0 ? current : loadedPhotos);
    } catch {
      setMessage("Uploaded photos could not be loaded right now.");
    } finally { setIsLoading(false); }
  };

  useEffect(() => { void loadUploadedPhotos(); }, [catId]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, allPhotos.length]);

  const uploadPhoto = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const file = fileInputRef.current?.files?.[0];
    if (!file) { setMessage("Choose a photo to upload."); return; }
    setIsUploading(true); setMessage(null);
    try {
      const formData = new FormData(form);
      formData.set("catId", catId); formData.set("file", file);
      const response = await fetch("/api/cat-photos", { method: "POST", body: formData });
      const payload = await response.json().catch(() => ({})) as UploadError;
      if (!response.ok) {
        throw new Error(errorMessageFor(payload));
      }
      const createdPhoto = payload as { photo?: UploadedPhoto };
      if (createdPhoto.photo) setUploadedPhotos((current) => [toGalleryPhoto(createdPhoto.photo!), ...current.filter((photo) => photo.id !== createdPhoto.photo!.id)]);
      form.reset(); setMessage("Photo saved to field gallery."); await loadUploadedPhotos(true);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally { setIsUploading(false); }
  };

  const chooseFile = () => fileInputRef.current?.click();
  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => { if (event.target.files?.[0]) setMessage(`Ready to upload: ${event.target.files[0].name}`); };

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
      <form className={styles.upload} onSubmit={uploadPhoto}>
        <input ref={fileInputRef} className={styles.fileInput} type="file" name="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} />
        <div className={styles.uploadFields}><input name="caption" maxLength={160} placeholder="Caption (optional)" aria-label="Photo caption" /><input name="note" maxLength={300} placeholder="Note (optional)" aria-label="Photo note" /></div>
        <div className={styles.uploadActions}><PixelButton type="button" variant="yellow" onClick={chooseFile} disabled={isUploading}>Upload Photo</PixelButton><PixelButton type="submit" variant="mint" disabled={isUploading}>{isUploading ? "Uploading…" : "Save"}</PixelButton></div>
        {message && <p className={styles.message} role="status">{message}</p>}
      </form>
      {allPhotos.length > 0 && (
        <div className={styles.grid}>
          {allPhotos.map((photo, index) => (
            <button className={styles.thumbnail} key={photo.id} type="button" onClick={() => setActiveIndex(index)} aria-label={`View observation: ${photo.caption}`}>
              <img className={photo.thumbnailFit === "cover" ? styles.uploadedImage : undefined} src={photo.src} alt={photo.caption} />
            </button>
          ))}
        </div>
      )}
      {activePhoto && (
        <div className={styles.viewer} role="dialog" aria-modal="true" aria-label="Field observation photo viewer">
          <div className={styles.viewerHeader}><button className={styles.close} type="button" onClick={close} aria-label="Close viewer"><X size={20} /></button></div>
          <div className={styles.imageArea} onPointerDown={(event) => setSwipeStart(event.clientX)} onPointerUp={onPointerUp}>
            <button className={styles.nav} type="button" onClick={previous} aria-label="Previous image"><ChevronLeft size={24} /></button>
            <img className={styles.image} src={activePhoto.src} alt={activePhoto.caption} draggable={false} />
            <button className={styles.nav} type="button" onClick={next} aria-label="Next image"><ChevronRight size={24} /></button>
          </div>
          <div className={styles.viewerInfo}>
            <p className={styles.caption}>{activePhoto.caption}</p>
            <p className={styles.details}>{activePhoto.date}{activePhoto.location ? ` · ${activePhoto.location}` : ""}</p>
            {activePhoto.note && <p className={styles.details}>{activePhoto.note}</p>}
          </div>
        </div>
      )}
    </PixelPanel>
  );
}
