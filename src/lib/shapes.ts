/** Una forma son los cuatro radios de las esquinas, cada uno «horizontal vertical» en %, en el orden de CSS. */
export function shape(h: readonly [number, number, number, number], v: readonly [number, number, number, number]) {
  return {
    borderTopLeftRadius: `${h[0]}% ${v[0]}%`,
    borderTopRightRadius: `${h[1]}% ${v[1]}%`,
    borderBottomRightRadius: `${h[2]}% ${v[2]}%`,
    borderBottomLeftRadius: `${h[3]}% ${v[3]}%`,
  };
}

/*
 * Las formas orgánicas del sitio (ni cuadradas ni redondas): las usan el retrato y la pantalla de carga.
 * La foto de origen es un círculo con el fondo del color de `ink`, así que su contenedor (que también es `ink`)
 * puede dejar de ser redondo sin que se note el borde de la foto. Reglas para que se vea bien:
 *  - Arriba los radios bajan de 50 %: ahí el fondo de la foto es liso y los rincones se rellenan sin costuras.
 *  - Abajo no bajan de 50 %: el borde lo marca la forma y no el círculo de la foto (que cortaría la camisa).
 *  - En cada lado, los dos radios suman 100 % o menos (si sumaran más, el navegador los reduciría solo).
 * La forma A es la misma que ponen `.portrait-shape` y `.loader-card` en globals.css: si cambias una, cambia la otra.
 */
export const SHAPE_A = shape([30, 42, 50, 50], [32, 36, 60, 60]);
export const SHAPE_B = shape([42, 30, 50, 50], [38, 28, 60, 56]);
export const SHAPE_C = shape([26, 46, 50, 50], [30, 40, 54, 60]);
export const SHAPES = [SHAPE_A, SHAPE_B, SHAPE_C] as const;
