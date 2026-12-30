import portraitImg from '../assets/portrait.png';
import { ExternalArrowIcon, SubstackIcon } from './Icons';

export function Hero() {
  return (
    <div className="hero-stage">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="wrap">
          <div className="txt hero-enter">
            <h1 id="hero-heading">
              <span className="hero-line">Building businesses;</span>{' '}
              <span className="hero-line">Shaping economies</span>
            </h1>
            <p>
              I’m Bolanle, a strategy and transformation professional working where business
              strategy, enterprise development and economic policy meet. I help leaders get clear,
              make sound decisions and turn them into results.
            </p>
            <div className="row">
              <a className="btn" href="#services">
                See how we can work together
              </a>
              <a
                className="btn line"
                href="https://boofafrica.substack.com/subscribe"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SubstackIcon />
                Subscribe on Substack
                <ExternalArrowIcon />
              </a>
            </div>
          </div>
          <div
            className="hero-portrait"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <img
              src={portraitImg}
              width="1024"
              height="1024"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              alt="Portrait of Bolanle Oyewole in a rose shirt, facing the camera"
            />
          </div>
        </div>
      </section>
      <div className="strap">
        <div className="wrap">
          <p>Rooted in Africa. Globally relevant.</p>
        </div>
      </div>
    </div>
  );
}
