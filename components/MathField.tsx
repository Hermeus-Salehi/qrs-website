"use client";

import { useEffect, useRef } from "react";

const BLUE = "#0B3B8C";
const WHITE = "#FFFFFF";
const GOLD = "#F2B31A";

export function MathField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;

    const draw = () => {
      const rect = container.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.floor(rect.width * ratio));
      const nextHeight = Math.max(1, Math.floor(rect.height * ratio));
      if (canvas.width !== nextWidth) canvas.width = nextWidth;
      if (canvas.height !== nextHeight) canvas.height = nextHeight;

      const context = canvas.getContext("2d");
      if (!context) return;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, rect.width, rect.height);

      const width = rect.width;
      const height = rect.height;

      context.strokeStyle = `${WHITE}20`;
      context.lineWidth = 1;
      for (let x = 0; x <= width; x += 42) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = 0; y <= height; y += 42) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      context.strokeStyle = `${WHITE}80`;
      context.lineWidth = 2;
      context.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const normalized = (x - width * 0.58) / (width * 0.17);
        const y = height * 0.69 - Math.exp(-0.5 * normalized * normalized) * height * 0.34;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();

      const nodes = [
        [0.08, 0.78], [0.18, 0.69], [0.27, 0.76], [0.37, 0.57],
        [0.47, 0.64], [0.58, 0.44], [0.68, 0.5], [0.79, 0.31],
        [0.9, 0.38], [0.96, 0.2], [0.23, 0.46], [0.42, 0.35],
      ];
      const connections = [
        [0, 1], [1, 2], [1, 10], [10, 3], [3, 4], [3, 11],
        [11, 5], [5, 6], [5, 7], [6, 8], [7, 8], [7, 9], [8, 9],
      ];

      context.strokeStyle = `${WHITE}55`;
      context.lineWidth = 1.25;
      connections.forEach(([from, to]) => {
        context.beginPath();
        context.moveTo(nodes[from][0] * width, nodes[from][1] * height);
        context.lineTo(nodes[to][0] * width, nodes[to][1] * height);
        context.stroke();
      });

      nodes.forEach(([x, y], index) => {
        context.beginPath();
        context.fillStyle = index === 7 ? GOLD : index % 3 === 0 ? WHITE : BLUE;
        context.arc(x * width, y * height, index === 7 ? 5 : 3.5, 0, Math.PI * 2);
        context.fill();
        if (index % 3 !== 0 && index !== 7) {
          context.strokeStyle = `${WHITE}AA`;
          context.stroke();
        }
      });

      context.strokeStyle = `${GOLD}CC`;
      context.lineWidth = 1.5;
      context.setLineDash([6, 8]);
      context.beginPath();
      context.moveTo(width * 0.58, height * 0.34);
      context.lineTo(width * 0.58, height * 0.72);
      context.stroke();
      context.setLineDash([]);
    };

    let frame = window.requestAnimationFrame(draw);
    const scheduleDraw = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(draw);
    };
    window.addEventListener("resize", scheduleDraw, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", scheduleDraw);
    };
  }, []);

  return (
    <div className="math-field" aria-hidden="true">
      <canvas ref={canvasRef} />
      <span className="math-field__formula math-field__formula--one">X ~ N(μ, Σ)</span>
      <span className="math-field__formula math-field__formula--two">y = β₀ + β₁x + ε</span>
      <span className="math-field__formula math-field__formula--three">∇ · F = 0</span>
    </div>
  );
}
