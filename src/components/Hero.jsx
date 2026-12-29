import portraitImg from '../assets/portrait.jpg';

export function Hero() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="txt">
            <h1>Building businesses; Shaping economies</h1>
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
                rel="noopener"
              >
                Subscribe on Substack
              </a>
            </div>
          </div>
          <img
            src={portraitImg}
            width="1024"
            height="1024"
            alt="Portrait of Bolanle Oyewole in a rose shirt, facing the camera"
          />
        </div>
      </section>
      <div className="strap">
        <div className="wrap">
          <p>Rooted in Africa. Globally relevant.</p>
        </div>
      </div>
    </>
  );
}
