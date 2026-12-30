import React from "react";

export interface MarkdownRendererProps {
  markdown: string;
}

/**
 * Renderizador ligero de Markdown sin dependencias externas.
 * Soporta: encabezados (#, ##, ###), negritas (**), listas desordenadas (-),
 * listas ordenadas (1.), reglas horizontales (---) y párrafos.
 * No se instala ninguna librería externa; si se requiere un renderizado más
 * completo (tablas, bloques de código, anidado), se debe agregar una
 * dependencia como react-markdown previo consentimiento del usuario.
 */
const MarkdownRenderer = ({ markdown }: MarkdownRendererProps): React.ReactNode => {
  const lines = markdown.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  const inline = (text: string): React.ReactNode => {
    const parts = text.split(/\*\*(.+?)\*\*/);
    return (
      <>
        {parts.map((part, idx) => {
          if (idx % 2 === 1) {
            return <strong key={idx}>{part}</strong>;
          }
          return part ? part : null;
        })}
      </>
    );
  };

  while (i < lines.length) {
    const line = lines[i];

    // Encabezados
    const h1 = line.match(/^#\s(.+)$/);
    const h2 = line.match(/^##\s(.+)$/);
    const h3 = line.match(/^###\s(.+)$/);
    if (h1) {
      blocks.push(<h1 key={i}>{inline(h1[1])}</h1>);
      i++;
      continue;
    }
    if (h2) {
      blocks.push(<h2 key={i}>{inline(h2[1])}</h2>);
      i++;
      continue;
    }
    if (h3) {
      blocks.push(<h3 key={i}>{inline(h3[1])}</h3>);
      i++;
      continue;
    }

    // Regla horizontal
    if (/^---+\s*$/.test(line)) {
      blocks.push(<hr key={i} />);
      i++;
      continue;
    }

    // Lista desordenada
    if (/^-\s/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^-\s/.test(lines[i])) {
        items.push(<li key={i}>{inline(lines[i].replace(/^-\s/, ""))}</li>);
        i++;
      }
      blocks.push(<ul>{items}</ul>);
      continue;
    }

    // Lista ordenada
    if (/^\d+\.\s/.test(line)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(
          <li key={i}>{inline(lines[i].replace(/^\d+\.\s*/, ""))}</li>
        );
        i++;
      }
      blocks.push(<ol>{items}</ol>);
      continue;
    }

    // Párrafo (agrupa líneas contiguas no vacías que no son bloque especial)
    if (line.trim() !== "") {
      const paras: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^(#|##|###|---|-|\d+\.)\s/.test(lines[i])
      ) {
        paras.push(lines[i]);
        i++;
      }
      blocks.push(<p key={i}>{inline(paras.join(" "))}</p>);
      continue;
    }

    i++;
  }

  return <>{blocks.length > 0 ? blocks : <p>{inline(markdown)}</p>}</>;
};

export default MarkdownRenderer;
