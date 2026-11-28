import profileImage from '../assets/social/bitmap.webp';

export const LINKEDIN_URL = 'https://www.linkedin.com/in/datejad/';
export const GITHUB_URL = 'https://github.com/IngDave';
export const RESUME_URL = 'https://drive.google.com/file/d/1cySfZO1opNzVAqvSeiaHP0IHNfYpk-6X/view';

/** Foto del hero. El archivo mide 800 × 800; en pantalla se muestra más chica (ver `.profile-image`). */
export const PROFILE = {
  src: profileImage,
  alt: 'David Tejada',
  width: 400,
  height: 400,
} as const;

/** Redes del hero. El `id` engancha el color de marca en CSS (`.social-link[data-social]`). */
export const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKEDIN_URL },
  { id: 'github', label: 'GitHub', href: GITHUB_URL },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]['id'];
