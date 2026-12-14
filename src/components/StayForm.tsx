"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChevronDown, UsersRound } from "lucide-react";
import { dateLabel, guestLabel, localDate, nextDay, type Stay } from "@/lib/stay";
import { revealOnEntry } from "@/components/ScrollReveal";

type DateFieldProps = {
  label: string; id: string; value: string; min?: string; onChange: (date: string) => void;
};

function DateField({ label, id, value, min, onChange }: DateFieldProps) {
  return (
    <label className="planner-field">
      <CalendarDays className="field-icon" aria-hidden="true" />
      <span className="field-words"><span>{label}</span><strong>{value ? dateLabel(value) : "Add date"}</strong></span>
      <ChevronDown className="field-chevron" size={14} />
      <input type="date" id={id} aria-label={label} value={value} min={min} required
        onFocus={(event) => { event.currentTarget.min = min || localDate(); }}
        onClick={(event) => {
          try { event.currentTarget.showPicker?.(); } catch { /* Browsers can also accept typed dates. */ }
        }}
        onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

type StayFormProps = { stay: Stay | null; forRoom?: boolean; onStayChange: (stay: Stay | null) => void };

const emptyStay: Stay = { arrival: "", departure: "", guests: 2 };

export function StayForm({ stay, forRoom = false, onStayChange }: StayFormProps) {
  const [draft, setDraft] = useState<Stay | null>(null);
  const values = stay ?? draft ?? emptyStay;
  const { arrival, departure, guests } = values;
  const [error, setError] = useState("");

  function edit(next: Stay) {
    setDraft(next);
    setError("");
    onStayChange(null);
  }

  function clearDates(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    edit({ ...emptyStay, guests });
    event.currentTarget.querySelector<HTMLInputElement>("#check-in")?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!arrival || arrival < localDate() || departure <= arrival) {
      setError("Choose a check-in today or later and a check-out after it.");
      return;
    }
    setError("");
    setDraft(null);
    onStayChange(values);
  }
  return (
    <section id="stay" ref={revealOnEntry} aria-labelledby="planner-title" className="planner-section site-gutter">
      <form id="stay-form" onSubmit={submit} onReset={clearDates} className="planner-form">
        <div className="planner-heading"><h2 id="planner-title">Plan your stay</h2>{forRoom && <p>Choose dates for your enquiry</p>}</div>
        <DateField label="Check-in" id="check-in" value={arrival} onChange={(date) => edit({
          ...values, arrival: date, departure: date && departure && departure <= date ? nextDay(date) : departure,
        })} />
        <DateField label="Check-out" id="check-out" min={arrival ? nextDay(arrival) : undefined} value={departure}
          onChange={(date) => edit({ ...values, departure: date })} />
        <label className="planner-field">
          <UsersRound className="field-icon" />
          <span className="field-words"><span>Guests</span><strong>{guestLabel(guests)}</strong></span>
          <ChevronDown className="field-chevron" size={14} />
          <select aria-label="Guests" value={guests} onChange={(event) => edit({ ...values, guests: Number(event.target.value) })}>
            {[1, 2, 3, 4].map((count) => <option key={count} value={count}>{guestLabel(count)}</option>)}
          </select>
        </label>
        <button type="submit" className="button button-green search-button">
          {forRoom ? "Prepare enquiry" : "Explore rooms"} <ArrowRight size={17} />
        </button>
      </form>
      {error && <p role="alert" className="form-error">{error}</p>}
    </section>
  );
}
