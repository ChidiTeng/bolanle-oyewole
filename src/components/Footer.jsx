import { Logo } from './Logo';
import { ExternalArrowIcon, LinkedInIcon, SubstackIcon } from './Icons';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-brand">
          <Logo size={26} variant="dark" />
          <span>© 2026 Bolanle Oyewole</span>
        </div>
        <a
          href="https://www.linkedin.com/in/bolanle-oyewole-654996210/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedInIcon size={18} />
          LinkedIn
          <ExternalArrowIcon size={14} />
        </a>
        <a href="https://boofafrica.substack.com" target="_blank" rel="noopener noreferrer">
          <SubstackIcon size={18} />
          Substack
          <ExternalArrowIcon size={14} />
        </a>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
