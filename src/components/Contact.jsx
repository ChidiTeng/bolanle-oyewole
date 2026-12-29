import { SETTINGS } from '../config/settings';

export function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <h2>Let’s work together</h2>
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
            rel="noopener"
          >
            Message me on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
