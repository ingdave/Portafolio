/** El símbolo de marca registrada (® dibujado en SVG, para que no dependa de cómo lo pinte la fuente). Es decorativo. */
function RegisteredIcon() {
  return (
    <svg className="brand-mark" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="7.1" />
      <path d="M5.9 11.4V4.6h2.4a1.95 1.95 0 0 1 0 3.9H5.9M8.4 8.5l1.9 2.9" />
    </svg>
  );
}

/** Marca de texto: el ícono de registrado y el nombre. Lo usan la esquina de la página y la pantalla de carga. */
export function BrandName() {
  return (
    <>
      <RegisteredIcon />
      <span>David Tejada</span>
    </>
  );
}
