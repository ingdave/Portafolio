# Seguridad

El portafolio es **solo frontend**: una app de React (Vite) sin base de datos, sin sesiones y sin API propia. Eso deja una superficie pequeña, pero no nula. Estas reglas cubren lo que sí puede salir mal en un sitio así.

## Enlaces externos

- Todo `target="_blank"` lleva `rel="noopener noreferrer"` (evita que la página destino acceda a `window.opener`).
- Los enlaces externos válidos son una lista corta y conocida: LinkedIn, GitHub, Google Drive (CV) y los proyectos en `ingdave.github.io`. Cualquier otro dominio nuevo se revisa antes de agregarlo.

## Sin JS inline ni HTML sin escapar

- Sin `onclick="…"`, `javascript:` ni `<script>` escritos a mano en el HTML. Los eventos se enlazan en componentes de React.
- Prohibido `dangerouslySetInnerHTML` (y `innerHTML` en código que no sea de React). React escapa el texto por defecto; esa protección no se apaga.
- Sin `eval`, `new Function` ni `setTimeout("string")`.
- Si en el futuro se muestra contenido que no es del dueño, se sanea con una librería específica; no se escribe un sanitizador a mano.

## Content Security Policy

GitHub Pages no permite cabeceras HTTP propias, así que la CSP va en un `<meta http-equiv="Content-Security-Policy">` dentro de `index.html`. Punto de partida:

```
default-src 'self';
script-src 'self';
style-src 'self';
font-src 'self';
img-src 'self';
connect-src 'self';
form-action 'none';
base-uri 'self'
```

- Vite no deja scripts en línea en el HTML construido (se confirma en el build real), así que `script-src 'self'` alcanza, sin nonce ni hashes. Si algún día aparece un script en línea, se documenta aquí la excepción y se prefiere un hash antes que `'unsafe-inline'`.
- Las fuentes son archivos locales (`src/assets/fonts/`): no hay orígenes de Google. `img-src` es solo `'self'`: desde la Fase 7 Vite no mete imágenes en línea (`assetsInlineLimit: 0`) y el build no contiene ningún `data:image`.
- Hoy no hay formularios ni llamadas a servicios externos: `connect-src 'self'` y `form-action 'none'`. Si se agrega uno, se suma su origen y solo ese.
- Por `<meta>` **no funcionan** `frame-ancestors`, `report-uri` ni `sandbox`. El sitio queda sin protección contra *clickjacking* por CSP. Es una limitación aceptada de GitHub Pages: no hay sesiones ni formularios que un iframe pueda secuestrar.
- Probada con el build real del rediseño (Fase 7), con esta política puesta como `<meta>`: carga, scroll, menú, modal, cursor, letras magnéticas y pantalla de carga, sin ninguna violación. Se mide con el evento `securitypolicyviolation` y con un control positivo (un `style` escrito como atributo sí dispara `style-src-attr`). GSAP, SplitText y Lenis solo cambian estilos desde JavaScript (`element.style`), que `style-src 'self'` permite, y el bundle no usa `eval` ni `new Function`.
- Se ajusta por evidencia (consola del navegador), no relajando a ciegas.

## Otras cabeceras

GitHub Pages no deja configurar `X-Content-Type-Options`, `Permissions-Policy` ni `Strict-Transport-Security`. Lo que sí se controla: `<meta name="referrer" content="strict-origin-when-cross-origin">` y, en Settings → Pages, **Enforce HTTPS**.

## Imágenes y recursos

- Las imágenes se importan desde `src/assets/` (las procesa Vite). Imágenes remotas solo si hace falta, y entonces el origen se agrega a `img-src`.
- Nada se carga desde un CDN en runtime (ver [Privacidad](#privacidad-cero-terceros-al-cargar)).

## Privacidad: cero terceros al cargar

- La página **no hace ninguna petición a otro origen** al cargar: ni Google Fonts, ni CDN, ni analítica, ni iconos remotos. Cada petición a un tercero le entrega al proveedor la IP del visitante y la cabecera `Referer`, sin que el visitante lo sepa.
- La CSP lo hace cumplir: con `default-src 'self'`, el navegador bloquea cualquier carga externa que se cuele.
- Los enlaces a LinkedIn, GitHub, Google Drive y los proyectos solo contactan a esos sitios si el visitante hace clic.
- Comprobación: pestaña Network con la caché desactivada; todas las filas deben ser del propio origen. Está en el checklist.

## Datos personales

- No publicar en el HTML correo, teléfono ni dirección salvo decisión explícita del dueño. Los canales públicos son LinkedIn y GitHub.
- Sin analítica ni *trackers* de terceros sin avisarlo y sin banner de consentimiento donde aplique.
- **Almacenamiento del navegador:** el sitio no usa cookies ni `localStorage`. Solo escribe una marca (`portfolio-intro-played = 1`) en `sessionStorage` para no repetir la pantalla de carga durante la sesión; no es un dato personal y se borra al cerrar la pestaña.

## Secretos y variables de entorno

- Todo lo que llega al navegador es público por definición. Una variable con prefijo `VITE_` termina dentro del JavaScript que descarga cualquiera.
- Por eso **ningún secreto** vive en el repo ni en variables `VITE_`. Si algún servicio entrega una clave pensada para ser pública, se trata como pública: no debe dar acceso a nada más que a lo mínimo.
- `.env*` fuera de git; solo se versiona `.env.example`, sin valores.

## Dependencias

- `pnpm audit` antes de cada despliegue y tras cada actualización mayor. Un hallazgo alto o crítico bloquea el despliegue.
- `pnpm-lock.yaml` siempre versionado; instalar en CI con `pnpm install --frozen-lockfile`.
- Cada dependencia nueva se justifica en el commit. Menos dependencias, menos superficie.

## Contacto

El único canal de contacto es un botón a LinkedIn: no hay formulario, ni envío de correo, ni código de servidor. LinkedIn no permite que una página web envíe mensajes a una bandeja (su API de mensajes es solo para socios aprobados), así que el visitante entra al perfil y escribe desde ahí.

- Es un `<a>` con `target="_blank"` y `rel="noopener noreferrer"`. La URL sale de `src/content/social.ts` y el botón está en el pie de la página.
- No se recoge ningún dato del visitante: el sitio no guarda ni envía nada.
- No se publica el correo personal (ver [Datos personales](#datos-personales)).
- No se envía correo desde un Outlook propio ni se automatiza LinkedIn (scraping, cookies, bots): lo primero exige guardar claves o tokens en el navegador, y lo segundo incumple los términos de LinkedIn.
- Si en el futuro se agrega un formulario, se reabren las reglas: servicio externo con CSP mínima, campo de correo para poder responder, campo *honeypot*, y mostrar siempre el resultado real (nunca un "enviado" optimista).

## Antes de publicar (checklist)

- [ ] `pnpm build` sin errores ni *warnings* de dependencias
- [ ] `pnpm audit` sin hallazgos altos o críticos
- [ ] Ningún `dangerouslySetInnerHTML`, `onclick` ni `#hex` nuevo fuera de lo permitido
- [ ] Todo enlace externo con `rel="noopener noreferrer"`
- [ ] Ninguna variable `VITE_` con algo que no deba ser público
- [ ] CSP aplicada y consola del navegador sin violaciones
- [ ] Network (caché desactivada): solo peticiones al propio origen, cero terceros
- [ ] Ningún secreto en el repo (`git log -p` / búsqueda de claves)
- [ ] **Enforce HTTPS** activado en Settings → Pages
