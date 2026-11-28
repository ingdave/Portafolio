import './styles/globals.css';
import { initNav } from './scripts/nav.js';
import { initModals } from './scripts/modals.js';
import { initTypewriter } from './scripts/typewriter.js';

// Los módulos <script type="module"> son diferidos: el DOM ya está listo.
initNav();
initModals();
initTypewriter();
