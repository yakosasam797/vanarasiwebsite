/* ========================================
   VARANASHI — CONSCIOUS LIVING
   Main Entry · Vite
   ======================================== */

import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { initNav } from './js/nav.js';
import { initAnimations } from './js/animations.js';

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initAnimations();
});
