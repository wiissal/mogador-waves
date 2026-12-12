import LiveClock from "../components/LiveClock";
import { EVENTS } from "../data/events";
import "./Schedule.css";

function Schedule() {
  const index = 0; // becomes dynamic in the next step
  const event = EVENTS[index];
  const prev = EVENTS[index - 1];
  const next = EVENTS[index + 1];

  return (
    <section className="schedule" id="schedule">
      <div className="schedule__sticky">
        {prev && (
          <img className="schedule__peek schedule__peek--prev" src={prev.image} alt="" />
        )}
        <img className="schedule__card" src={event.image} alt={event.alt} />
        {next && (
          <img className="schedule__peek schedule__peek--next" src={next.image} alt="" />
        )}

        <dl className="schedule__meta">
          <div>
            <dt>Location</dt>
            <dd>{event.location}</dd>
          </div>
          <div>
            <dt>Dates</dt>
            <dd>{event.dates}</dd>
          </div>
        </dl>

        <h2 className="schedule__title">
          <span>{event.title[0]}</span>
          <span>{event.title[1]}</span>
        </h2>

        <a href="#camps" className="schedule__join">
          Join the group
        </a>

        <ol className="schedule__progress" aria-label="Events">
          {EVENTS.map((item, i) => (
            <li key={item.id} className={i === index ? "is-active" : ""} />
          ))}
        </ol>

        <div className="schedule__footer">
          <span>
            {"//"} <LiveClock />
          </span>
          <span>{"//"} Essaouira, Morocco</span>
        </div>
      </div>
    </section>
  );
}

export default Schedule;