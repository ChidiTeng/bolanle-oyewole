import { WRITING_POSTS } from '../data/content';
import { ExternalArrowIcon, SubstackIcon } from './Icons';

export function Writing() {
  const [featuredPost, ...secondaryPosts] = WRITING_POSTS;

  return (
    <section className="band writing" id="writing" aria-labelledby="writing-heading">
      <div className="wrap">
        <div className="writing-head" data-reveal="">
          <div>
            <h2 id="writing-heading">Read my thinking</h2>
            <p>On Substack, I write about enterprise, policy and what makes economies work.</p>
          </div>
          <div className="row">
            <a
              className="btn"
              href="https://boofafrica.substack.com/subscribe"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SubstackIcon />
              Subscribe on Substack
              <ExternalArrowIcon />
            </a>
            <a
              className="btn line"
              href="https://boofafrica.substack.com/archive"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read all posts
              <ExternalArrowIcon />
            </a>
          </div>
        </div>

        <div className="editorial-grid">
          {featuredPost && (
            <a
              className="essay-feature"
              href={featuredPost.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal=""
            >
              <div className="essay-meta">
                <time dateTime={featuredPost.dateTime}>{featuredPost.dateLabel}</time>
                <span className="essay-rule" aria-hidden="true" />
              </div>
              <h3>{featuredPost.title}</h3>
              <span className="essay-cta">
                Read on Substack
                <ExternalArrowIcon size={16} />
              </span>
            </a>
          )}

          <div className="essay-stack">
            {secondaryPosts.map((post, idx) => (
              <a
                key={post.href}
                className="essay-card"
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal=""
                style={{ '--delay': `${(idx + 1) * 90}ms` }}
              >
                <div className="essay-meta">
                  <time dateTime={post.dateTime}>{post.dateLabel}</time>
                  <ExternalArrowIcon size={15} />
                </div>
                <h3>{post.title}</h3>
                <span className="essay-cta">
                  Read on Substack
                  <ExternalArrowIcon size={15} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
