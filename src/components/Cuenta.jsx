import { useState, useEffect } from "react";

function calcular() {
  const ahora = new Date();

  if (ahora.getMonth() === 11 && ahora.getDate() === 25) {
    return { navidad: true };
  }

  let navidad = new Date(ahora.getFullYear(), 11, 25);
  if (ahora > navidad) {
    navidad = new Date(ahora.getFullYear() + 1, 11, 25);
  }

  const falta = navidad - ahora;
  return {
    navidad: false,
    dias: Math.floor(falta / 86400000),
    horas: Math.floor(falta / 3600000) % 24,
    minutos: Math.floor(falta / 60000) % 60,
    segundos: Math.floor(falta / 1000) % 60,
  };
}

export default function Cuenta() {
  const [tiempo, setTiempo] = useState(null);

  useEffect(() => {
    setTiempo(calcular());
    const id = setInterval(() => setTiempo(calcular()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!tiempo) return <div className="cuenta" style={{ minHeight: "110px" }} />;

  if (tiempo.navidad) {
    return <p className="cuenta-final">¡Hoy es Navidad! 🎅</p>;
  }

  const cajas = [
    ["Días", tiempo.dias],
    ["Horas", tiempo.horas],
    ["Min", tiempo.minutos],
    ["Seg", tiempo.segundos],
  ];

  return (
    <div className="cuenta">
      {cajas.map(([nombre, valor]) => (
        <div className="caja vidrio" key={nombre}>
          <strong>{String(valor).padStart(2, "0")}</strong>
          <span>{nombre}</span>
        </div>
      ))}
    </div>
  );
}