"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import { getCatById } from "@/data/cats";
import { mapSpots, type CatMapSpot } from "@/data/mapSpots";
import { CatMapModal } from "@/components/map/CatMapModal";

function markerSymbol(spot: CatMapSpot) {
  if (spot.id === "white-voice-yellow-bowl") return "◆";
  if (spot.id === "orange-white-safe-distance") return "●";
  return "♟";
}

export function PixelMapView() {
  const [selectedSpot, setSelectedSpot] = useState<CatMapSpot | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const dragStart = useRef({ x: 0, y: 0 });
  const hasDragged = useRef(false);
  const zoomRef = useRef(1);
  const viewportRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedCat = selectedSpot ? getCatById(selectedSpot.catId) : undefined;
  const canvasStyle = { transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) scale(${zoom})` };

  function getMapMetrics(zoomValue: number) {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return { minZoom: 0.7, maxX: 0, maxY: 0 };

    const { width: viewportWidth, height: viewportHeight } = viewport.getBoundingClientRect();
    const baseWidth = canvas.offsetWidth;
    const baseHeight = canvas.offsetHeight;
    const minZoom = Math.max(0.7, viewportWidth / baseWidth, viewportHeight / baseHeight);
    const scaledWidth = baseWidth * zoomValue;
    const scaledHeight = baseHeight * zoomValue;

    return {
      minZoom,
      maxX: Math.max(0, (scaledWidth - viewportWidth) / 2),
      maxY: Math.max(0, (scaledHeight - viewportHeight) / 2),
    };
  }

  function clampOffset(nextOffset: { x: number; y: number }, zoomValue: number) {
    const { maxX, maxY } = getMapMetrics(zoomValue);
    return {
      x: Math.min(maxX, Math.max(-maxX, nextOffset.x)),
      y: Math.min(maxY, Math.max(-maxY, nextOffset.y)),
    };
  }

  function setConstrainedZoom(requestedZoom: number) {
    const { minZoom } = getMapMetrics(requestedZoom);
    const nextZoom = Math.min(2.2, Math.max(minZoom, requestedZoom));
    zoomRef.current = nextZoom;
    setZoom(nextZoom);
    setOffset((currentOffset) => clampOffset(currentOffset, nextZoom));
  }

  function constrainView() {
    setConstrainedZoom(zoomRef.current);
  }

  useEffect(() => {
    constrainView();
    window.addEventListener("resize", constrainView);
    const viewport = viewportRef.current;
    const resizeObserver = viewport ? new ResizeObserver(constrainView) : null;
    if (viewport) resizeObserver?.observe(viewport);
    return () => {
      window.removeEventListener("resize", constrainView);
      resizeObserver?.disconnect();
    };
  }, []);

  function resetMap() {
    const resetZoom = Math.max(1, getMapMetrics(1).minZoom);
    zoomRef.current = resetZoom;
    setZoom(resetZoom);
    setOffset(clampOffset({ x: 0, y: 0 }, resetZoom));
  }

  function changeZoom(amount: number) {
    setConstrainedZoom(Number((zoomRef.current + amount).toFixed(2)));
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPointer.current = { x: event.clientX, y: event.clientY };
    dragStart.current = { x: event.clientX, y: event.clientY };
    hasDragged.current = false;
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const totalDistance = Math.hypot(event.clientX - dragStart.current.x, event.clientY - dragStart.current.y);
    if (!hasDragged.current && totalDistance < 5) return;

    hasDragged.current = true;
    if (!isDragging) setIsDragging(true);
    const x = event.clientX - lastPointer.current.x;
    const y = event.clientY - lastPointer.current.y;
    setOffset((current) => clampOffset({ x: current.x + x, y: current.y + y }, zoomRef.current));
    lastPointer.current = { x: event.clientX, y: event.clientY };
  }

  function stopDragging(event: PointerEvent<HTMLElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    setIsDragging(false);
  }

  function handleWheel(event: WheelEvent<HTMLElement>) {
    event.preventDefault();
    changeZoom(event.deltaY < 0 ? 0.12 : -0.12);
  }

  function selectSpot(spot: CatMapSpot) {
    setSelectedSpot(spot);
  }

  function handleMarkerClick(event: MouseEvent<HTMLButtonElement>, spot: CatMapSpot) {
    event.preventDefault();
    event.stopPropagation();
    selectSpot(spot);
  }

  return (
    <>
      <section ref={viewportRef} className={`pixel-map-scroll ${isDragging ? "is-dragging" : ""}`} aria-label="Gem Garden cat map with interactive sighting points" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={stopDragging} onPointerCancel={stopDragging} onWheel={handleWheel}>
        <div ref={canvasRef} className="pixel-map-view" style={canvasStyle}>
          {!imageFailed && <img className="pixel-map-view__image" src="/assets/maps/cat-town-map.webp" alt="" onError={() => setImageFailed(true)} />}
          {imageFailed && <FallbackTown />}
          <p className="pixel-map-view__stamp">MEWMEW<br />TOWN MAP</p>
          <p className="pixel-map-view__north">N ↑</p>
          {mapSpots.map((spot) => (
            <button
              type="button"
              className={`cat-map-marker cat-map-marker--${spot.zoneId}`}
              key={spot.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              onPointerDown={(event) => event.stopPropagation()}
              onPointerUp={(event) => event.stopPropagation()}
              onClick={(event) => handleMarkerClick(event, spot)}
              aria-label={`Open field card: ${spot.label}`}
            >
              <span aria-hidden="true">{markerSymbol(spot)}</span>
              <b>{spot.label}</b>
            </button>
          ))}
        </div>
        <p className="map-map-hint">DRAG TO EXPLORE · SCROLL TO ZOOM</p>
        <div className="map-zoom-controls" aria-label="Map zoom controls">
          <button type="button" onClick={() => changeZoom(0.15)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => changeZoom(-0.15)} aria-label="Zoom out">−</button>
          <button type="button" onClick={resetMap}>RESET</button>
        </div>
        <section className="pixel-map-info" aria-live="polite">
          <p className="pixel-map-info__eyebrow">{selectedSpot ? "CURRENT SIGHTING" : "AREA NOTES"}</p>
          <h2>{selectedSpot ? "Temporary field card ready" : "Tap a sighting point"}</h2>
          <p>{selectedSpot ? "Open the marker to read this cat’s latest field record." : "Sighting points are observation records, not confirmed exact locations."}</p>
        </section>
      </section>
      {selectedSpot && selectedCat && <CatMapModal cat={selectedCat} spot={selectedSpot} onClose={() => setSelectedSpot(null)} />}
    </>
  );
}

function FallbackTown() {
  return (
    <div className="pixel-town-fallback" aria-hidden="true">
      <div className="pixel-town-fallback__river" />
      <div className="pixel-town-fallback__road pixel-town-fallback__road--main" />
      <div className="pixel-town-fallback__road pixel-town-fallback__road--side" />
      <div className="pixel-town-fallback__crosswalk" />
      <i className="pixel-building pixel-building--gate">CAT GATE</i>
      <i className="pixel-building pixel-building--cafe">CREAM STOP</i>
      <i className="pixel-building pixel-building--house-a">MINT HOME</i>
      <i className="pixel-building pixel-building--house-b">PINK HOME</i>
      <i className="pixel-building pixel-building--bowl">YELLOW BOWL</i>
      <i className="pixel-building pixel-building--garden">GARDEN</i>
      <i className="pixel-tree pixel-tree--one" /><i className="pixel-tree pixel-tree--two" /><i className="pixel-tree pixel-tree--three" />
      <i className="pixel-bush pixel-bush--one" /><i className="pixel-bush pixel-bush--two" /><i className="pixel-bush pixel-bush--three" />
    </div>
  );
}
