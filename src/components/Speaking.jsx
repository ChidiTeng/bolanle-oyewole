import { SPEAKING_TOPICS } from '../data/content';
import { ArrowRightIcon } from './Icons';

export function Speaking({ onOpenForm }) {
  return (
    <section className="band talk" id="speaking" aria-labelledby="speaking-heading">
      <div className="wrap two">
        <div>
          <h2 id="speaking-heading">What I speak about</h2>
          <p>I shape each talk around your audience and the conversation you want to start.</p>
          <a
            className="btn"
            data-form="speaking-invitation"
            href="#speaking-invitation"
            onClick={(e) => {
              e.preventDefault();
              onOpenForm('speaking-invitation');
            }}
          >
            Invite me to speak
            <ArrowRightIcon />
          </a>
        </div>
        <ul className="topics">
          {SPEAKING_TOPICS.map((topic) => (
            <li key={topic}>
              <h3>{topic}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
