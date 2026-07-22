import type { Event } from "@/content/types";

export function EventCard({ event }: { event: Event }) {
  return (
    <article className="event-card" aria-labelledby={`${event.slug}-title`}>
      <div className="event-card__date" aria-label="Date to be announced">
        <span>TBA</span>
        <span>Date</span>
      </div>
      <div className="event-card__content">
        <div className="card-label-row">
          <span className="status-label">{event.status}</span>
          {event.provisional ? <span className="provisional-label">Provisional</span> : null}
        </div>
        <p className="event-card__type">{event.eventType}</p>
        <h3 id={`${event.slug}-title`}>{event.title}</h3>
        <p>{event.description}</p>
      </div>
      <dl className="event-card__details">
        <div>
          <dt>Date</dt>
          <dd>To be announced</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>To be confirmed</dd>
        </div>
        <div>
          <dt>Registration</dt>
          <dd>Link coming soon</dd>
        </div>
      </dl>
    </article>
  );
}

