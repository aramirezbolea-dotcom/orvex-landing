// Service terms shown on the conditions page, the FAQ and the plan cards.
export const REVISION_ROUNDS = 2;
// Maintenance includes a few small changes a month. A small change is one
// edit of content already on the web; the lists below are what the client
// reads, so they say exactly what counts and what doesn't.
export const MONTHLY_CHANGES = 3;

// Maintenance is optional. This is what a client gets without it.
export const WITHOUT_FEE =
  "Sin cuota pagas solo la web: te entrego sus archivos y te ayudo a publicarla en otro alojamiento.";

// The first month of maintenance is free: the first monthly fee is charged
// this many days after the web is paid. Same value as the admin platform.
export const FREE_MAINTENANCE_DAYS = 30;

// If a monthly fee cannot be charged, hosting can be suspended this many days
// after telling the client, until it is paid. Same value as the platform.
export const UNPAID_GRACE_DAYS = 15;

export const SMALL_CHANGE_EXAMPLES = [
  "Cambiar un horario, un teléfono, un email o una dirección.",
  "Actualizar los precios de una lista o tabla (hasta 10 precios).",
  "Cambiar una foto, o añadir hasta 5 fotos a una galería que ya existe.",
  "Cambiar un párrafo de texto (unas 100 palabras como máximo).",
  "Poner o quitar un aviso: vacaciones, cierre temporal, una oferta.",
];

export const NOT_SMALL_CHANGES = [
  "Crear una página o una sección nueva.",
  "Reescribir los textos de una página entera.",
  "Cambiar el diseño, los colores o la estructura de la web.",
  "Añadir funciones nuevas: reservas, formularios, blog, tienda…",
];
