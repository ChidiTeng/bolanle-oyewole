import { SETTINGS } from '../config/settings';
import { ContactArtwork } from './EditorialArt';
import { ExternalArrowIcon, LinkedInIcon } from './Icons';

export function Contact() {
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact-grid">
        <div className="contact-body" data-reveal="">
          <h2 id="contact-heading">Let’s work together</h2>
          <p>
            Building an enterprise? Transforming an organisation? Convening impactful conversations?
            Start with the option that fits, or write to me directly.
          </p>
          <a className="mail" href={`mailto:${SETTINGS.email}`}>
            {SETTINGS.email}
          </a>
          <div className="row">
            <a className="btn" href="#services">
              Choose a service
            </a>
            <a
              className="btn line"
              href="https://www.linkedin.com/in/bolanle-oyewole-654996210/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              Message me on LinkedIn
              <ExternalArrowIcon />
            </a>
          </div>
        </div>
        <ContactArtwork />
      </div>
    </section>
  );
}
