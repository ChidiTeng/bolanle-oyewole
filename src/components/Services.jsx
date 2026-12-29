import { SERVICES } from '../data/content';

export function Services({ onOpenForm }) {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <div className="head">
          <h2>Work with me</h2>
          <p>
            Choose by what you need: one decision resolved, steady support, a defined project, or a
            voice at your event.
          </p>
        </div>

        <div className="cards">
          {SERVICES.map((service) => (
            <article className="svc" key={service.id}>
              <div>
                <h3>{service.title}</h3>
                <p>
                  {service.lead ? (
                    <>
                      <strong>{service.lead}</strong> {service.description}
                    </>
                  ) : (
                    service.description
                  )}
                </p>
                <ul>
                  {service.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <a
                className="btn"
                data-form={service.id}
                href={`#${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenForm(service.id);
                }}
              >
                {service.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
