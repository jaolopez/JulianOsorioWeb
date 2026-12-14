import { defineArrayMember, defineField, defineType } from "sanity";
import { campoFoto } from "./campos";

/** Datos generales: contacto, redes y textos para Google. */
export const ajustes = defineType({
  name: "ajustes",
  title: "Contacto y redes",
  type: "document",
  fields: [
    defineField({ name: "correo", title: "Correo de contacto", type: "string", validation: (r) => r.email() }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      description: "Con indicativo del país, sólo números. Ej: 573001234567",
      validation: (r) => r.regex(/^\d{8,15}$/, { name: "número" }),
    }),
    defineField({ name: "ciudad", title: "Ciudad", type: "string", initialValue: "Medellín, Colombia" }),
    defineField({
      name: "redes",
      title: "Redes y plataformas",
      type: "object",
      description: "Pegá la dirección completa de cada perfil. Las que queden vacías no se muestran.",
      options: { collapsible: false },
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "spotify", title: "Spotify", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
        defineField({ name: "appleMusic", title: "Apple Music", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
      ],
    }),
    defineField({
      name: "descripcion",
      title: "Descripción para Google",
      type: "text",
      rows: 3,
      description: "Dos líneas que resumen el sitio. Es lo que aparece debajo del título en los buscadores.",
    }),
  ],
  preview: { prepare: () => ({ title: "Contacto y redes" }) },
});

/** Portada: lo primero que se ve al entrar. */
export const portada = defineType({
  name: "portada",
  title: "Portada",
  type: "document",
  fields: [
    defineField({
      name: "titular",
      title: "Frase bajo el nombre",
      type: "string",
      description: "Acompaña al nombre grande del inicio. Ej: «Universo creativo».",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "bajada",
      title: "Presentación corta",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "manifiesto",
      title: "Manifiesto",
      type: "text",
      rows: 4,
      description: "Párrafo que se ilumina palabra por palabra al bajar por la página.",
    }),
    campoFoto("fotoManifiesto", "Foto del manifiesto", "La foto pequeña que acompaña al manifiesto. Si queda vacía no se muestra foto."),
    defineField({
      name: "albumDestacado",
      title: "Música destacada",
      type: "reference",
      to: [{ type: "album" }, { type: "cancion" }],
      description: "El disco o la canción que suena desde la portada. Si queda vacío se usa el disco más reciente.",
    }),
    defineField({
      name: "textoDestacado",
      title: "Texto destacado",
      type: "reference",
      to: [{ type: "texto" }],
      description: "El poema o texto que se muestra en la portada. Si queda vacío se muestra el más reciente.",
    }),
  ],
  preview: { prepare: () => ({ title: "Portada" }) },
});

const NOMBRES = { musica: "Música", escritura: "Escritura", fotografia: "Fotografía", gastronomia: "Gastronomía" } as const;

/**
 * «Textos de la página» de cada sección del menú: lo que se lee arriba de la
 * página y la foto de su puerta en el inicio. Hay uno por sección, con id fijo
 * (`pagina-musica`, …): no se crean ni se borran.
 */
export const pagina = defineType({
  name: "pagina",
  title: "Textos de la página",
  type: "document",
  fields: [
    defineField({ name: "clave", title: "Sección", type: "string", hidden: true, readOnly: true }),
    defineField({
      name: "lema",
      title: "Lema",
      type: "string",
      description: "Rótulo pequeño arriba de la página y en su puerta del inicio. Ej: «Paisajes sonoros».",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "cursiva",
      title: "Frase en cursiva",
      type: "string",
      description: "Segunda línea del título grande de la página, en cursiva. Ej: «prosa y verso».",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "frase",
      title: "Presentación",
      type: "text",
      rows: 3,
      description: "Párrafo corto bajo el título de la página. En Gastronomía también acompaña el bloque de la mesa en el inicio.",
    }),
    campoFoto(
      "foto",
      "Foto de la puerta en el inicio",
      "La foto de esta sección en las cuatro puertas de la portada. En Música también es la funda del primer disco."
    ),
  ],
  preview: {
    select: { clave: "clave" },
    prepare: ({ clave }) => ({ title: `Textos de la página · ${NOMBRES[clave as keyof typeof NOMBRES] ?? ""}` }),
  },
});

/** «Acerca de mí»: la sección del inicio que cuenta quién es Julián. */
export const acerca = defineType({
  name: "acerca",
  title: "Acerca de mí",
  type: "document",
  fields: [
    campoFoto("retrato", "Retrato"),
    defineField({ name: "intro", title: "Frase de entrada", type: "text", rows: 2 }),
    defineField({
      name: "bio",
      title: "Biografía",
      type: "array",
      of: [{ type: "block", styles: [{ title: "Normal", value: "normal" }, { title: "Cita", value: "blockquote" }] }],
    }),
    defineField({
      name: "hitos",
      title: "Momentos",
      type: "array",
      description: "Línea de tiempo. Ej: 2017 — Lanzamiento de «Infinito más cercano».",
      of: [
        defineArrayMember({
          type: "object",
          name: "hito",
          fields: [
            defineField({ name: "anio", title: "Año", type: "string", validation: (r) => r.required() }),
            defineField({ name: "texto", title: "Qué pasó", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "anio", subtitle: "texto" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Acerca de mí" }) },
});
