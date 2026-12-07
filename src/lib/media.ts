/** Media queries que deciden dónde corre cada animación. Un solo lugar para que todas coincidan. */

/** El usuario no pidió menos movimiento. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Hay un puntero preciso con hover (ratón o trackpad), no un dedo. */
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

/** Pantalla de escritorio: donde los efectos de puntero tienen espacio. */
export const DESKTOP = '(min-width: 992px)';

/**
 * Efectos que dependen del ratón: movimiento permitido, puntero preciso y pantalla ancha.
 * La regla de `.project-thumb` en globals.css repite esta misma condición: si cambias una, cambia la otra.
 */
export const POINTER_EFFECTS = `${MOTION_OK} and ${FINE_POINTER} and ${DESKTOP}`;
