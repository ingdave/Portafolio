import { ExternalLink } from '../ui/ExternalLink.tsx';
import { GitHubIcon, LinkedInIcon, ResumeIcon } from '../ui/icons.tsx';
import { Typewriter } from '../ui/Typewriter.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { ROLES } from '../../content/roles.ts';
import { PROFILE, RESUME_URL, SOCIAL_LINKS, type SocialId } from '../../content/social.ts';

const TITLE_ID = `${SECTION_ID.about}-titulo`;

const SOCIAL_ICONS: Record<SocialId, typeof LinkedInIcon> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

export function AboutSection() {
  return (
    <section
      id={SECTION_ID.about}
      aria-labelledby={TITLE_ID}
      className="landing-section flex items-center justify-center"
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
        <img
          src={PROFILE.src}
          alt={PROFILE.alt}
          width={PROFILE.width}
          height={PROFILE.height}
          fetchPriority="high"
          className="profile-image"
        />
        <div className="text-center">
          <p className="fs-xl fs-cs-4">hola, soy</p>
          <h1 id={TITLE_ID} className="fs-xxl fs-cs-5">
            DAVID TEJADA
          </h1>
          <Typewriter roles={ROLES} className="typewriter-container fs-sm font-mono pt-2" />

          <div className="flex justify-center gap-4 pt-4">
            {SOCIAL_LINKS.map(({ id, label, href }) => {
              const Icon = SOCIAL_ICONS[id];
              return (
                <ExternalLink key={id} href={href} aria-label={label} data-social={id} className="social-link">
                  <span className="filled" />
                  <Icon />
                </ExternalLink>
              );
            })}
            <ExternalLink href={RESUME_URL} aria-label="Ver currículum" className="btn-action btn-cv">
              <ResumeIcon />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
