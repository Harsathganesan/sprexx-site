import { useState, useEffect } from "react";
import Seo from "../components/Seo.jsx";

const CAPABILITY_CHARTS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `/images/capabilities/cap-${i + 1}.jpg`,
  alt: `SPREXX Manufacturing capability specification chart ${i + 1}`,
}));

export function CapabilitiesSection({ asPage = false }) {
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);

  const openModal = (chart) => {
    setSelected(chart);
    setZoom(1);
  };

  const closeModal = () => {
    setSelected(null);
    setZoom(1);
  };

  const zoomIn = () => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
  const zoomOut = () => setZoom((z) => Math.max(0.5, +(z - 0.5).toFixed(2)));
  const resetZoom = () => setZoom(1);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "+" || e.key === "=") zoomIn();
      if (e.key === "-") zoomOut();
      if (e.key === "0") resetZoom();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <section id="capabilities" className="section alt reveal">
        <div className="container">
          {asPage ? <h1>Our Capabilities</h1> : <h2>Our Capabilities</h2>}
          <div className="grid grid-4">
            {CAPABILITY_CHARTS.map((chart) => (
              <div
                key={chart.id}
                className="card product-card cap-card"
                onClick={() => openModal(chart)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(chart);
                  }
                }}
              >
                <div className="product-card-media cap-card-media">
                  <img className="product-card-img cap-card-img" src={chart.src} alt={chart.alt} loading="lazy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="lightbox" onClick={closeModal} role="dialog" aria-modal="true" aria-label="Capability chart viewer">
          <div className="lightbox-toolbar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-controls">
              <button type="button" className="lightbox-btn" onClick={zoomOut} aria-label="Zoom out">−</button>
              <span className="lightbox-zoom-label">{Math.round(zoom * 100)}%</span>
              <button type="button" className="lightbox-btn" onClick={zoomIn} aria-label="Zoom in">+</button>
              <button type="button" className="lightbox-btn" onClick={resetZoom}>Reset</button>
            </div>
            <button type="button" className="lightbox-btn lightbox-close" onClick={closeModal} aria-label="Close viewer">✕</button>
          </div>
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.src}
              alt={selected.alt}
              className="lightbox-img"
              style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? "920px" : "none" }}
              onClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
              title="Click image to toggle zoom"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default function Capabilities() {
  return (
    <>
      <Seo
        title="Our Capabilities | SPREXX Manufacturing, Chennai"
        description="Dimension catalogues, ANSI, DIN, and IS standard bushing specifications and capabilities from SPREXX Manufacturing, Chennai."
      />
      <CapabilitiesSection asPage />
    </>
  );
}
