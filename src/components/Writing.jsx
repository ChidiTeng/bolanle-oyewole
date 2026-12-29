import { WRITING_POSTS } from '../data/content';

export function Writing() {
  return (
    <section className="band" id="writing">
      <div className="wrap">
        <div className="head">
          <h2>Read my thinking</h2>
          <p>On Substack, I write about enterprise, policy and what makes economies work.</p>
        </div>
        <div className="posts">
          {WRITING_POSTS.map((post) => (
            <a key={post.href} href={post.href} target="_blank" rel="noopener">
              <time dateTime={post.dateTime}>{post.dateLabel}</time>
              <h3>{post.title}</h3>
            </a>
          ))}
        </div>
        <div className="row">
          <a
            className="btn"
            href="https://boofafrica.substack.com/subscribe"
            target="_blank"
            rel="noopener"
          >
            Subscribe on Substack
          </a>
          <a
            className="btn line"
            href="https://boofafrica.substack.com/archive"
            target="_blank"
            rel="noopener"
          >
            Read all posts
          </a>
        </div>
      </div>
    </section>
  );
}
