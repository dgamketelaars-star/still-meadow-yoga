import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { classTypes, schedule } from "@/data/studio";

export type Slot = { title: string; day: string };
type Field = "name" | "email" | "class";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Select = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="relative">
    <select {...props} className="field appearance-none pr-12" />
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} aria-hidden="true" />
  </div>
);

const Booking = ({ slot, onSlotChange }: { slot: Slot | null; onSlotChange: (s: Slot | null) => void }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const thanksRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const focusNext = useRef<"thanks" | "name" | null>(null);

  const title = slot?.title ?? "";
  const day = slot?.day ?? "";
  const days = schedule.filter((s) => s.title === title);

  useEffect(() => {
    if (slot?.title) setErrors((e) => ({ ...e, class: undefined }));
  }, [slot?.title]);

  useEffect(() => {
    if (focusNext.current === "thanks") thanksRef.current?.focus();
    if (focusNext.current === "name") nameRef.current?.focus();
    focusNext.current = null;
  }, [sent]);

  const update = (field: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL.test(form.email.trim())) e.email = "This email address looks incomplete. Check for a typo.";
    if (!title) e.class = "Choose the class you'd like to join.";
    setErrors(e);
    const first = (["name", "email", "class"] as Field[]).find((f) => e[f]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    focusNext.current = "thanks";
    setSent(true);
  };

  const reset = () => {
    setForm({ name: "", email: "", message: "" });
    onSlotChange(null);
    focusNext.current = "name";
    setSent(false);
  };

  const when = day ? `${title} on ${day}` : title;

  return (
    <section id="book" className="section" aria-labelledby="book-title">
      <div className="container grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 id="book-title" className="section-title">Book your spot</h2>
          <p className="lead mt-6 max-w-sm">Ready to begin? Choose a class and I'll confirm your spot by email.</p>
        </div>

        {sent ? (
          <div ref={thanksRef} tabIndex={-1} className="self-start rounded-3xl bg-card p-8 focus:outline-none md:p-10">
            <Check className="text-primary" size={28} aria-hidden="true" />
            <p className="mt-4 font-display text-3xl">Thank you, {form.name.trim().split(" ")[0]}</p>
            <p className="mt-2 text-muted-foreground">
              Your request for {when} is in. I'll confirm your spot at {form.email.trim()}.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">This is a portfolio demo, so nothing was actually sent.</p>
            <button type="button" onClick={reset} className="btn-outline mt-6">Book another class</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Name</label>
                <input ref={nameRef} id="name" type="text" autoComplete="name" value={form.name} onChange={update("name")}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className="field" />
                {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input id="email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={update("email")}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className="field" />
                {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="class" className="field-label">Class</label>
                <Select id="class" value={title} onChange={(e) => onSlotChange(e.target.value ? { title: e.target.value, day: "" } : null)}
                  aria-invalid={!!errors.class} aria-describedby={errors.class ? "class-error" : undefined}>
                  <option value="">Choose a class</option>
                  {classTypes.map((c) => <option key={c.title} value={c.title}>{c.title}</option>)}
                </Select>
                {errors.class && <p id="class-error" className="field-error">{errors.class}</p>}
              </div>
              <div>
                <label htmlFor="day" className="field-label">
                  Day <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <Select id="day" value={day} disabled={!title} onChange={(e) => onSlotChange({ title, day: e.target.value })}>
                  <option value="">{title ? "Any day" : "Choose a class first"}</option>
                  {days.map((d) => <option key={d.day} value={d.day}>{d.day}, {d.time}</option>)}
                </Select>
              </div>
            </div>
            <div>
              <label htmlFor="message" className="field-label">
                Message <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <textarea id="message" rows={4} value={form.message} onChange={update("message")}
                placeholder="Injuries, questions, or how long you've been practising." className="field resize-y" />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary">Request my spot</button>
              <p className="text-sm text-muted-foreground">Portfolio demo: requests are not sent.</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Booking;
