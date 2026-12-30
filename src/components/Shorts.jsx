import { useState } from 'react';
import { YOUTUBE_CHANNEL, YOUTUBE_SHORTS } from '../data/content';
import { ExternalArrowIcon, PlayIcon } from './Icons';

export function Shorts() {
  const [playingId, setPlayingId] = useState(null);

  return (
    <section className="band shorts-band" id="videos" aria-labelledby="videos-heading">
      <div className="wrap">
        <div className="writing-head" data-reveal="">
          <div>
            <h2 id="videos-heading">Watch in sixty seconds</h2>
            <p>
              Quick, practical takeaways on strategy, scaling and pricing from the Business Series
              with Bolanle.
            </p>
          </div>
          <div className="row">
            <a
              className="btn"
              href={YOUTUBE_CHANNEL.handleUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch all Shorts
              <ExternalArrowIcon />
            </a>
            <a
              className="btn line"
              href={YOUTUBE_CHANNEL.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe on YouTube
              <ExternalArrowIcon />
            </a>
          </div>
        </div>

        <div className="shorts-grid">
          {YOUTUBE_SHORTS.map((short, idx) => {
            const isPlaying = playingId === short.id;
            const shortUrl = `https://www.youtube.com/shorts/${short.id}`;

            return (
              <article
                className="short-card"
                key={short.id}
                data-reveal=""
                style={{ '--delay': `${idx * 70}ms` }}
              >
                <div className="short-frame">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${short.id}?autoplay=1&rel=0`}
                      title={short.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      className="short-trigger"
                      aria-label={`Play Short: ${short.title}`}
                      onClick={() => setPlayingId(short.id)}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${short.id}/oar2.jpg`}
                        alt={short.title}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="short-scrim" aria-hidden="true" />
                      <span className="short-play" aria-hidden="true">
                        <PlayIcon size={22} />
                      </span>
                      <span className="short-topic">{short.topic}</span>
                    </button>
                  )}
                </div>
                <div className="short-body">
                  <h3>{short.title}</h3>
                  <a
                    className="short-link"
                    href={shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open on YouTube
                    <ExternalArrowIcon size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
