"use client";

import { useId, useState } from "react";
import { WhatsApp } from "@/components/ui/icons";
import type { Dict } from "@/content/dictionaries";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";

type Labels = Dict["contact"]["form"];
type Fields = { name: string; location: string; plot: string; building: string; floors: string; service: string; budget: string; notes: string };
const empty: Fields = { name: "", location: "", plot: "", building: "", floors: "", service: "", budget: "", notes: "" };

/** Form order: menyusun pesan WhatsApp dari isian. Tidak ada data yang dikirim ke server. */
export function OrderForm({ labels, intro, outro }: { labels: Labels; intro: string; outro: string }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<{ name?: string; location?: string }>({});
  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = {
      name: fields.name.trim() ? undefined : labels.errorName,
      location: fields.location.trim() ? undefined : labels.errorLocation,
    };
    setErrors(next);
    if (next.name || next.location) {
      const first = next.name ? "name" : "location";
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const message = buildOrderMessage(
      intro,
      [
        [labels.name, fields.name],
        [labels.location, fields.location],
        [labels.plot, fields.plot],
        [labels.building, fields.building],
        [labels.floors, fields.floors],
        [labels.service, fields.service],
        [labels.budget, fields.budget],
        [labels.notes, fields.notes],
      ],
      outro,
    );
    const href = waLink(message);
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  const text = (key: "name" | "location" | "plot", required = false, hint?: string) => {
    const id = `${uid}-${key}`;
    const error = key === "plot" ? undefined : errors[key];
    return (
      <div className="fld">
        <label htmlFor={id}>
          {labels[key]}
          {required && <span className="fld__req"> ({labels.required})</span>}
        </label>
        <input
          id={id}
          name={key}
          type="text"
          value={fields[key]}
          onChange={set(key)}
          placeholder={hint}
          autoComplete={key === "name" ? "name" : "off"}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        {error && (
          <p className="fld__err" id={`${id}-err`} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  };
  const select = (key: "building" | "floors" | "service" | "budget", options: readonly string[]) => {
    const id = `${uid}-${key}`;
    return (
      <div className="fld">
        <label htmlFor={id}>{labels[key]}</label>
        <select id={id} name={key} value={fields[key]} onChange={set(key)}>
          <option value="">{labels.choose}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
    );
  };

  return (
    <form className="frm" onSubmit={onSubmit} noValidate>
      <div className="frm__grid">
        {text("name", true)}
        {text("location", true, labels.locationHint)}
        {text("plot", false, labels.plotHint)}
        {select("building", labels.buildings)}
        {select("floors", labels.floorOptions)}
        {select("service", labels.serviceOptions)}
        {select("budget", labels.budgets)}
        <div className="fld fld--wide">
          <label htmlFor={`${uid}-notes`}>{labels.notes}</label>
          <textarea id={`${uid}-notes`} name="notes" rows={3} value={fields.notes} onChange={set("notes")} placeholder={labels.notesHint} />
        </div>
      </div>
      <div className="frm__foot">
        <button type="submit" className="btn btn--block">
          <WhatsApp className="btn__icon" />
          {labels.submit}
        </button>
        <p className="t-small soft">{labels.opening}</p>
      </div>
    </form>
  );
}
