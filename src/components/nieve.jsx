import { useState, useEffect, useRef } from "react";

export default function Nieve() {
  const [activa, setActiva] = useState(false);
  const canvas = useRef(null);

  useEffect(() => {
    if (!activa) return;

    const c = canvas.current;
    const ctx = c.getContext("2d");
    const copos = [];
    let frame;

    function ajustar() {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    }
    ajustar();
    window.addEventListener("resize", ajustar);

    for (let i = 0; i < 120; i++) {
      copos.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        radio: 1 + Math.random() * 3,
        velocidad: 0.5 + Math.random() * 1.5,
        angulo: Math.random() * Math.PI * 2,
      });
    }

    function dibujar() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "white";
      for (const f of copos) {
        f.y += f.velocidad;
        f.angulo += 0.01;
        f.x += Math.sin(f.angulo) * 0.5;
        if (f.y > c.height) {
          f.y = -5;
          f.x = Math.random() * c.width;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radio, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(dibujar);
    }
    dibujar();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", ajustar);
    };
  }, [activa]);

  return (
    <>
      {activa && <canvas ref={canvas} className="nieve-canvas" />}
      <button className="boton boton-nieve" onClick={() => setActiva(!activa)}>
        {activa ? "Parar nieve" : "❄️ Activar nieve"}
      </button>
    </>
  );
}