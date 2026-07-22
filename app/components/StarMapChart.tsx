"use client";

import { useEffect, useRef, useState } from "react";
import { starMap } from "../data/love";

declare global {
  interface Window {
    Celestial?: {
      display: (config: Record<string, unknown>) => void;
      skyview: (opts: {
        date?: Date;
        location?: [number, number];
        timezone?: number;
      }) => void;
    };
  }
}

const CELESTIAL_SCRIPTS = [
  "https://cdn.jsdelivr.net/npm/d3@3.5.17/d3.min.js",
  "https://cdn.jsdelivr.net/npm/d3-celestial@0.7.35/lib/d3.geo.projection.min.js",
  "https://cdn.jsdelivr.net/npm/d3-celestial@0.7.35/celestial.min.js",
];

let scriptsPromise: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.head.appendChild(script);
  });
}

function loadCelestialScripts(): Promise<void> {
  if (!scriptsPromise) {
    scriptsPromise = CELESTIAL_SCRIPTS.reduce(
      (chain, src) => chain.then(() => loadScript(src)),
      Promise.resolve(),
    );
  }
  return scriptsPromise;
}

function buildConfig(width: number) {
  return {
    container: "celestial-map",
    width,
    projection: "airy",
    transform: "equatorial",
    interactive: true,
    controls: false,
    form: false,
    location: false,
    formFields: {
      location: false,
      general: false,
      stars: false,
      dsos: false,
      constellations: false,
      lines: false,
      other: false,
      download: false,
    },
    geopos: [starMap.latitude, starMap.longitude],
    follow: "zenith",
    zoomlevel: 1,
    zoomextend: 12,
    adaptable: true,
    lines: {
      graticule: { show: false },
      equatorial: { show: false },
      ecliptic: { show: false },
      galactic: { show: false },
    },
    constellations: {
      show: true,
      names: false,
      lineStyle: { stroke: "#6b7fa3", width: 0.8, opacity: 0.55 },
    },
    mw: { show: false },
    background: { fill: "#000000", stroke: "#000000", opacity: 1, width: 0 },
    stars: {
      show: true,
      limit: 5.5,
      colors: false,
      style: { fill: "#ffffff", opacity: 0.9 },
      names: false,
      size: 5,
      exponent: -0.28,
    },
    dsos: { show: false },
    planets: {
      show: true,
      which: ["mer", "ven", "lun", "mar", "jup", "sat"],
      names: true,
      namesType: "es",
      symbolType: "disk",
      symbols: {
        mer: { fill: "#c8c8c8", size: 5 },
        ven: { fill: "#c8c8c8", size: 5 },
        lun: { fill: "#e8e8e8", size: 7 },
        mar: { fill: "#c8c8c8", size: 5 },
        jup: { fill: "#f4728a", size: 9 },
        sat: { fill: "#d4d4d4", size: 6 },
      },
      nameStyle: {
        fill: "rgba(255,255,255,0.65)",
        font: "11px Georgia, 'Times New Roman', serif",
        align: "left",
        baseline: "middle",
      },
    },
    horizon: { show: false },
    daylight: { show: false },
    datapath: "https://ofrohn.github.io/data/",
  };
}

export default function StarMapChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    async function renderMap() {
      const width = container!.clientWidth;
      if (width < 100 || readyRef.current) return;

      try {
        await loadCelestialScripts();

        if (cancelled || !window.Celestial || !container) return;

        readyRef.current = true;

        window.Celestial.display(buildConfig(width));
        window.Celestial.skyview({
          date: new Date(starMap.datetime),
          location: [starMap.latitude, starMap.longitude],
          timezone: starMap.timezone,
        });

        document.getElementById("celestial-form")?.remove();
        document.getElementById("error")?.remove();

        if (!cancelled) setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    renderMap();

    const observer = new ResizeObserver(() => {
      if (!readyRef.current) renderMap();
    });
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      container.innerHTML = "";
      document.getElementById("celestial-form")?.remove();
      document.getElementById("error")?.remove();
      readyRef.current = false;
    };
  }, []);

  return (
    <div className="relative w-full">
      {status === "loading" && (
        <p className="absolute inset-0 flex items-center justify-center font-serif text-sm text-rose-300/70">
          Cargando mapa estelar…
        </p>
      )}
      {status === "error" && (
        <p className="absolute inset-0 flex items-center justify-center px-6 text-center font-serif text-sm text-rose-300/80">
          No se pudo cargar el mapa. Revisa tu conexión e intenta recargar.
        </p>
      )}
      <div
        id="celestial-map"
        ref={containerRef}
        className="star-map-canvas min-h-[420px] w-full md:min-h-[480px]"
      />
    </div>
  );
}
