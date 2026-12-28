import { classTypes, schedule } from "@/data/studio";
import type { Slot } from "@/components/Booking";

const levelOf = (title: string) => classTypes.find((c) => c.title === title)?.level;

const Schedule = ({ onPick }: { onPick: (s: Slot) => void }) => (
  <section id="schedule" className="section" aria-labelledby="schedule-title">
    <div className="container max-w-4xl">
      <h2 id="schedule-title" className="section-title">Weekly schedule</h2>
      <p className="lead mt-6">Drop in any time, no commitment required. Pick a class to book your spot.</p>

      <ul className="mt-12 divide-y divide-border border-y border-border">
        {schedule.map((s) => (
          <li key={s.day} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 sm:grid-cols-[9rem_9rem_1fr_auto]">
            <p className="font-semibold">{s.day}</p>
            <p className="order-3 text-muted-foreground tabular-nums sm:order-none">{s.time}</p>
            <p className="order-4 col-span-2 sm:order-none sm:col-span-1">
              <span className="font-display text-2xl">{s.title}</span>
              <span className="ml-3 text-sm text-muted-foreground">{levelOf(s.title)}</span>
            </p>
            <button
              type="button"
              onClick={() => onPick({ title: s.title, day: s.day })}
              className="btn-outline row-span-1 min-h-11 px-5 text-sm sm:row-auto"
              aria-label={`Book ${s.title} on ${s.day}`}
            >
              Book
            </button>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Schedule;
