import profileImage from '../assets/profile.webp';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/datejad/';
export const GITHUB_URL = 'https://github.com/IngDave';
export const RESUME_URL = 'https://drive.google.com/file/d/1cySfZO1opNzVAqvSeiaHP0IHNfYpk-6X/view';

/** Retrato de «Acerca de mí». El archivo mide 640 × 640 y se muestra a unos 450 px en el círculo (`.portrait`). */
export const PROFILE = {
  src: profileImage,
  alt: 'David Tejada',
  width: 400,
  height: 400,
} as const;

/** Redes que aparecen en el pie. */
export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  { id: 'github', label: 'GitHub', href: GITHUB_URL },
] as const;
