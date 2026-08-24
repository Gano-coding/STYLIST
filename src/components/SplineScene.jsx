import React, { Suspense } from "react";

// Pattern 6 (lazy loading): defer the heavy Spline runtime until the scene is actually rendered
const Spline = React.lazy(() => import("@splinetool/react-spline"));

/**
 * Lazy-loaded Spline scene wrapper (Riso-styled loading fallback).
 *
 * Usage:
 *   <SplineScene scene="https://prod.spline.design/YOUR-SCENE-ID/scene.splinecode" height={480} />
 *
 * Get the scene URL: Spline editor → Export → Code Export → React → copy URL.
 */
export default function SplineScene({ scene, height = 480, className = "", ...splineProps }) {
  return (
    <div className={className} style={{ width: "100%", height }}>
      <Suspense
        fallback={
          <div
            role="status"
            className="w-full h-full riso-card bg-riso-yellow/20 flex flex-col items-center justify-center gap-3"
          >
            <span className="ink-dots" aria-hidden="true"><span /><span /><span /></span>
            <span className="font-mono text-xs tracking-widest text-riso-navy/70">LOADING 3D SCENE…</span>
          </div>
        }
      >
        <Spline scene={scene} renderOnDemand={true} {...splineProps} />
      </Suspense>
    </div>
  );
}
