import { AboutArtwork } from './EditorialArt';
import { ExternalArrowIcon, LinkedInIcon } from './Icons';

export function About() {
  return (
    <section className="band about" id="about" aria-labelledby="about-heading">
      <div className="wrap two">
        <div className="about-lead" data-reveal="">
          <h2 id="about-heading">Strategy that holds up in practice</h2>
          <AboutArtwork />
        </div>
        <div data-reveal="" style={{ '--delay': '90ms' }}>
          <p>
            I began my career in core strategy consulting and later moved into business finance.
            That combination shapes how I work: a strategy should connect to revenue, and a plan
            should survive contact with the day-to-day.
          </p>
          <p>
            I’ve worked across fashion, media and entertainment, agriculture, technology, education
            and fintech. Seeing how different sectors solve similar problems helps me ask better
            questions of yours.
          </p>
          <p>
            My vision is to contribute to sustainable enterprise growth, and to Africa’s economic
            emergence as a globally relevant player.
          </p>
          <div className="row">
            <a
              className="btn line"
              href="https://www.linkedin.com/in/bolanle-oyewole-654996210/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              Connect on LinkedIn
              <ExternalArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
