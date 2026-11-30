/**
 * Correcciones ortográficas de los artículos de Julio, aplicadas sobre el texto que llega de
 * Medium (feed + archivo) al construir el sitio. Así no se pierden al sincronizar.
 *
 * - `title`: título corregido (la URL del artículo no cambia: el slug está congelado).
 * - `replace`: pares [texto en Medium, texto corregido] para el cuerpo y el extracto.
 *
 * Las rayas de inciso, las comillas de cierre y los niveles de título se normalizan para todos
 * los artículos en @/lib/medium (no hace falta añadirlos aquí).
 *
 * Ojo: Medium usa espacios especiales (\u00a0 no separable, \u200a fino alrededor de "—").
 * Si Julio corrige el texto en Medium, el build avisa de que la corrección ya no hace falta
 * y se puede borrar de aquí. Solo ortografía y gramática: nunca cambiar el contenido clínico.
 */
export const correcciones: Record<string, { title?: string; replace?: [string, string][] }> = {
  // Dos comportamientos que matan tu matrimonio
  a13c5fa45264: {
    title: "Dos comportamientos que matan tu matrimonio",
    replace: [["Pero al mismo tiempo, funcionan", "Pero, al mismo tiempo, funcionan"]],
  },

  // 11 formas para mostrar comprensión
  fd42d4170461: { replace: [["emociones y/o ideas rígidas", "emociones o ideas rígidas"]] },

  // La naturaleza del tiempo para sanar tras la traición en una relación
  "23b0bceafff2": {
    replace: [
      ["discusiones, y reproches", "discusiones y reproches"],
      ["Pongamos un ejemplo: Tras", "Pongamos un ejemplo: tras"],
      ["Veamos un ejemplo: Dos", "Veamos un ejemplo: dos"],
      ["y por tanto, merecen", "y, por tanto, merecen"],
    ],
  },

  // El tiempo de calidad en pareja
  e0ce1524c5cf: {
    title: "El tiempo de calidad en pareja: esa verdad incómoda de la que poco se habla",
    replace: [["experiencia terapeutica", "experiencia terapéutica"]],
  },

  // Lo que esconde la búsqueda de la razón
  "6f7f19214bdb": { title: "Lo que esconde la búsqueda de la razón en las relaciones de pareja" },

  // Celos e inseguridad en la pareja
  "774b52700111": {
    title: "Celos e inseguridad en la pareja: cómo romper el ciclo de la duda y el miedo",
    // Números con emoji incompleto ("1️") → "1."
    replace: [
      ...["1", "2", "3", "4"].map((n): [string, string] => [`${n}️ <strong>`, `${n}. <strong>`]),
      ["<h2>Celos vs. Inseguridad:", "<h2>Celos frente a inseguridad:"],
    ],
  },

  // Cuánto me cuesta terminar esa relación de pareja
  ff597bb5aca6: {
    title: "Cuánto me cuesta terminar esa relación de pareja",
    replace: [
      // Viñetas con emoji → lista
      [
        "<p>🔹 <em>“No quiero que él sufra o piense mal de mí por terminar la relación.”</em><br />🔹 <em>“No quiero que sienta que lo abandono.”</em></p>",
        "<ul><li><em>“No quiero que él sufra o piense mal de mí por terminar la relación.”</em></li><li><em>“No quiero que sienta que lo abandono.”</em></li></ul>",
      ],
      // Subtítulo que repetía el título al inicio del artículo
      ["<h2>Cuanto me cuesta terminar esa relación de\u00a0pareja</h2>", ""],
      [
        "Lo más característico de estas personas su <strong>fobia al dolor que les genera el rechazo, es tan intensa</strong> que",
        "Lo más característico de estas personas es su <strong>fobia al dolor que les genera el rechazo: es tan intensa</strong> que",
      ],
    ],
  },

  // Infidelidad
  "97d077a8fc76": {
    title: "Infidelidad: lo que realmente ocurre en una relación después de la traición",
    replace: [
      ["nos permitia verlo, mas alla del ámbito sexual, asi podremos", "nos permite ir más allá del ámbito sexual; así podremos"],
      ["de la relación, (por ejemplo", "de la relación (por ejemplo"],
      ["la opinion de", "la opinión de"],
      ["para escuchar, y comprender", "para escuchar y comprender"],
      ["reflexionar: <strong>¿Qué es", "reflexionar: <strong>¿qué es"],
      ["preguntarte: <strong>¿Qué hace", "preguntarte: <strong>¿qué hace"],
      ["no reside tanto en el acto en sí, sino en", "no reside tanto en el acto en sí como en"],
      ["traición para ti y tu pareja</strong>", "traición para ti y tu pareja.</strong>"],
    ],
  },
};
