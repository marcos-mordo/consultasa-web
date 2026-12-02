import { Fragment, type ReactNode } from 'react';

/**
 * Formato en línea sencillo y seguro (sin HTML): **negrita** y [texto](https://enlace).
 * Solo se aceptan enlaces http(s), mailto y rutas internas.
 */
export function enLinea(texto: string): ReactNode[] {
  const partes: ReactNode[] = [];
  const patron = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let ultimo = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = patron.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    if (m[1] !== undefined) {
      partes.push(<strong key={i++}>{m[1]}</strong>);
    } else if (m[2] !== undefined && m[3] !== undefined) {
      const href = m[3];
      if (/^(https?:\/\/|mailto:|\/)/.test(href)) {
        const externo = href.startsWith('http');
        partes.push(
          <a key={i++} href={href} {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {m[2]}
          </a>,
        );
      } else {
        partes.push(m[2]);
      }
    }
    ultimo = patron.lastIndex;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}

/**
 * Texto de bloque: párrafos separados por línea en blanco, «## » subtítulo, «### » subtítulo menor,
 * líneas que empiezan por «- » como lista y «1. » como lista numerada.
 */
export function Texto({ fuente }: { fuente: string }) {
  const bloques = fuente.replace(/\r\n/g, '\n').split(/\n{2,}/);
  const salida: ReactNode[] = [];
  let lista: { tipo: 'ul' | 'ol'; items: string[] } | null = null;

  const cerrarLista = () => {
    if (!lista) return;
    const Tag = lista.tipo;
    salida.push(
      <Tag key={salida.length}>
        {lista.items.map((it, j) => (
          <li key={j}>{enLinea(it)}</li>
        ))}
      </Tag>,
    );
    lista = null;
  };

  for (const bruto of bloques) {
    const bloque = bruto.trim();
    if (!bloque) continue;
    const lineas = bloque.split('\n').map((l) => l.trim());
    if (lineas.every((l) => /^- /.test(l)) || lineas.every((l) => /^\d+\. /.test(l))) {
      const tipo = /^- /.test(lineas[0]!) ? 'ul' : 'ol';
      const items = lineas.map((l) => l.replace(/^(- |\d+\. )/, ''));
      if (lista && lista.tipo === tipo) lista.items.push(...items);
      else {
        cerrarLista();
        lista = { tipo, items };
      }
      continue;
    }
    cerrarLista();
    if (bloque.startsWith('### ')) salida.push(<h3 key={salida.length}>{enLinea(bloque.slice(4))}</h3>);
    else if (bloque.startsWith('## ')) salida.push(<h2 key={salida.length}>{enLinea(bloque.slice(3))}</h2>);
    else
      salida.push(
        <p key={salida.length}>
          {lineas.map((l, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {enLinea(l)}
            </Fragment>
          ))}
        </p>,
      );
  }
  cerrarLista();
  return <>{salida}</>;
}
