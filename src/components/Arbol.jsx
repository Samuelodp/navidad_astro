import { useState } from "react";

const luces = [
  [150, 75], [130, 115], [172, 118],
  [110, 160], [150, 170], [190, 160],
  [85, 215], [125, 225], [170, 222], [212, 215],
  [55, 275], [105, 265], [150, 280], [200, 265], [245, 275],
];

const colores = ["#ff4d5e", "#ffd93d", "#4dabff", "#ff7ad9"];

export default function Arbol() {
  const [encendidas, setEncendidas] = useState(luces.map(() => false));

  function cambiar(i) {
    setEncendidas(encendidas.map((e, j) => (j === i ? !e : e)));
  }

  function todas(valor) {
    setEncendidas(luces.map(() => valor));
  }

  const total = encendidas.filter((e) => e).length;

  return (
    <div className="arbol-caja">
      <svg className="arbol-svg" viewBox="0 0 300 360">
        <rect x="130" y="300" width="40" height="50" fill="#6b4226" />
        <polygon points="150,150 280,300 20,300" fill="#0b5a30" />
        <polygon points="150,90 255,215 45,215" fill="#117a40" />
        <polygon points="150,40 230,140 70,140" fill="#1f9a52" />
        <polygon
          points="150,14 154.7,25.5 167.1,26.4 157.6,34.5 160.6,46.6 150,40 139.4,46.6 142.4,34.5 132.9,26.4 145.3,25.5"
          fill="#f4c95d"
          style={{ filter: "drop-shadow(0 0 10px #f4c95d)" }}
        />
        {luces.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="8"
            onClick={() => cambiar(i)}
            style={{
              fill: encendidas[i] ? colores[i % 4] : "#33414f",
              filter: encendidas[i] ? `drop-shadow(0 0 8px ${colores[i % 4]})` : "none",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          />
        ))}
      </svg>



      <div className="arbol-botones">
        <button className="boton" onClick={() => todas(true)}>
          Encender todas
        </button>
        <button className="boton claro" onClick={() => todas(false)}>
          Apagar todas
        </button>
      </div>
    </div>
  );
}