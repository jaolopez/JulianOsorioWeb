import { BookIcon } from "@sanity/icons/Book";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { HomeIcon } from "@sanity/icons/Home";
import { ImagesIcon } from "@sanity/icons/Images";
import { LemonIcon } from "@sanity/icons/Lemon";
import { PlayIcon } from "@sanity/icons/Play";
import { UserIcon } from "@sanity/icons/User";
import { VideoIcon } from "@sanity/icons/Video";
import type { ComponentType } from "react";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

/**
 * Panel lateral del Studio, ordenado como el menú del sitio: Inicio, Música,
 * Escritura, Fotografía, Gastronomía, Acerca de mí y Contacto. Quien edita
 * busca por el nombre que ve en la barra de navegación y dentro encuentra
 * todo lo que se cambia en esa página: primero sus «Textos de la página» y
 * después lo que se publica en ella.
 *
 * Las piezas fijas (portada, textos de cada página, acerca de mí, contacto)
 * se abren directo en su formulario: no tiene sentido una lista con un solo
 * elemento ni dejar que alguien cree un segundo por error.
 */

export const TIPOS_UNICOS = ["portada", "pagina", "acerca", "ajustes"];

type Icono = ComponentType;
type Item = ReturnType<StructureBuilder["listItem"]>;

/** Un documento fijo que se abre directo en su formulario. */
const unico = (S: StructureBuilder, titulo: string, tipo: string, id: string, icono?: Icono) => {
  const item = S.listItem()
    .title(titulo)
    .id(id)
    .schemaType(tipo)
    .child(S.document().schemaType(tipo).documentId(id).title(titulo));
  return icono ? item.icon(icono) : item;
};

/** Lista de documentos que se publican en una página. */
const lista = (S: StructureBuilder, tipo: string, titulo: string, icono: Icono) =>
  S.documentTypeListItem(tipo).title(titulo).icon(icono);

/** Carpeta con todo lo de una página del menú. */
const carpeta = (S: StructureBuilder, titulo: string, id: string, icono: Icono, items: Item[]) =>
  S.listItem().title(titulo).id(id).icon(icono).child(S.list().title(titulo).id(id).items(items));

/** «Textos de la página» de una sección. */
const textos = (S: StructureBuilder, clave: string) =>
  unico(S, "Textos de la página", "pagina", `pagina-${clave}`, DocumentTextIcon);

/** Ícono de disco: el de la librería no trae uno. */
const DiscoIcon: Icono = () => (
  <svg viewBox="0 0 25 25" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={1.2}>
    <circle cx="12.5" cy="12.5" r="8" />
    <circle cx="12.5" cy="12.5" r="2.2" />
  </svg>
);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenido del sitio")
    .items([
      carpeta(S, "Inicio", "inicio", HomeIcon, [unico(S, "Portada", "portada", "portada", HomeIcon)]),

      carpeta(S, "Música", "musica", PlayIcon, [
        textos(S, "musica"),
        lista(S, "album", "Discos", DiscoIcon),
        lista(S, "cancion", "Canciones sueltas", PlayIcon),
        lista(S, "video", "Videos", VideoIcon),
      ]),

      carpeta(S, "Escritura", "escritura", BookIcon, [textos(S, "escritura"), lista(S, "texto", "Textos y poemas", BookIcon)]),

      carpeta(S, "Fotografía", "fotografia", ImagesIcon, [textos(S, "fotografia"), lista(S, "galeria", "Galerías", ImagesIcon)]),

      carpeta(S, "Gastronomía", "gastronomia", LemonIcon, [
        textos(S, "gastronomia"),
        lista(S, "experiencia", "Experiencias", LemonIcon),
      ]),

      unico(S, "Acerca de mí", "acerca", "acerca", UserIcon),
      unico(S, "Contacto y redes", "ajustes", "ajustes", EnvelopeIcon),
    ]);
