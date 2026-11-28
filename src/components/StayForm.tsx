"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChevronDown, Download, UsersRound } from "lucide-react";
import { dateLabel, localDate, nextDay, type Stay } from "@/lib/stay";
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

type StayFormProps = { capacity?: number; initial?: Stay | null; forRoom?: boolean; onStay: (stay: Stay) => void };

export function StayForm({ capacity = 4, initial, forRoom = false, onStay }: StayFormProps) {
  const [arrival, setArrival] = useState(initial?.arrival ?? "");
  const [departure, setDeparture] = useState(initial?.departure ?? "");
  const [guests, setGuests] = useState(initial?.guests ?? 2);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!arrival || arrival < localDate() || departure <= arrival) {
      setError("Choose a check-in today or later and a check-out after it.");
      return;
    }
    setError("");
    onStay({ arrival, departure, guests });
  }
  return (
    <section id="stay" ref={revealOnEntry} aria-labelledby="planner-title" className="planner-section site-gutter">
      <form onSubmit={submit} className="planner-form">
        <div className="planner-heading"><h2 id="planner-title">Plan your stay</h2>{forRoom && <p>Save a personal itinerary</p>}</div>
        <DateField label="Check-in" id="check-in" value={arrival} onChange={(date) => {
          setArrival(date);
          if (date && departure && departure <= date) setDeparture(nextDay(date));
        }} />
        <DateField label="Check-out" id="check-out" min={arrival ? nextDay(arrival) : undefined} value={departure} onChange={setDeparture} />
        <label className="planner-field">
          <UsersRound className="field-icon" />
          <span className="field-words"><span>Guests</span><strong>{guests} {guests === 1 ? "guest" : "guests"}</strong></span>
          <ChevronDown className="field-chevron" size={14} />
          <select aria-label="Guests" value={guests} onChange={(event) => setGuests(Number(event.target.value))}>
            {Array.from({ length: capacity }, (_, i) => i + 1).map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
          </select>
        </label>
        <button type="submit" className="button button-green search-button">
          {forRoom ? <>Download stay plan <Download size={16} /></> : <>Find a room <ArrowRight size={17} /></>}
        </button>
      </form>
      {error && <p role="alert" className="form-error">{error}</p>}
    </section>
  );
}
