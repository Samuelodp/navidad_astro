import { useState } from "react";

const plantillas = [
  (n) => `Hola ${n}, te deseo unas felices fiestas llenas de calma, alegría y grandes momentos junto a los tuyos. ¡Feliz Navidad!`,
  (n) => `${n}, te deseo un 2027 con mucha salud, buenas noticias y mucha energía.`,
  (n) => `Feliz Navidad, ${n}. Gracias por estar ahí, ¡nos vemos el año que viene!`,
];

export default function Felicitador() {
  const [nombre, setNombre] = useState("");
  const [indice, setIndice] = useState(0);
  const [copiado, setCopiado] = useState(false);

  const nombreLimpio = nombre.trim();
  const mensaje = nombreLimpio
    ? plantillas[indice](nombreLimpio)
    : "Escribe un nombre y aparecerá tu felicitación.";

  function otra() {
    setIndice((indice + 1) % plantillas.length);
  }

  function copiar() {
    navigator.clipboard.writeText(mensaje);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1500);
  }

  return (
    <div className="felicitador vidrio">
      <input
        type="text"
        placeholder="Nombre de la persona"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p className="mensaje">{mensaje}</p>
      <div className="botones">
        <button className="boton claro" onClick={otra}>
          Otra felicitación
        </button>
        <button className="boton" onClick={copiar} disabled={!nombreLimpio}>
          {copiado ? "¡Copiado!" : "Copiar"}
        </button>
      </div>
    </div>
  );
}