import { SERVICES } from '../data/content';
import { ArrowRightIcon } from './Icons';

export function Services({ onOpenForm }) {
  return (
    <section className="band" id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="head">
          <h2 id="services-heading">Work with me</h2>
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
                <ArrowRightIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
