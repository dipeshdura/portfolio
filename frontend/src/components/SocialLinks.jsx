import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io5";
import { socialLinks } from "../portfolio";

const icons = { GitHub: IoLogoGithub, LinkedIn: IoLogoLinkedin };

export default function SocialLinks() {
  if (!socialLinks.length) return null;

  return (
    <ul className="social-links" aria-label="Social profiles">
      {socialLinks.map(({ name, url }) => {
        const Icon = icons[name];
        return (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true" />{name}</a>
          </li>
        );
      })}
    </ul>
  );
}
