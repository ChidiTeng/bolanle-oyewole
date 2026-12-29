import { SPEAKING_TOPICS } from '../data/content';

export function Speaking({ onOpenForm }) {
  return (
    <section className="band talk" id="speaking">
      <div className="wrap two">
        <div>
          <h2>What I speak about</h2>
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
