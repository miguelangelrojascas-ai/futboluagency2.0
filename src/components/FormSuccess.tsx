"use client";

import { useEffect, useRef } from "react";
import LocaleLink from "@/components/LocaleLink";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Step = { title: string; desc: string };

/**
 * What a form turns into once it is sent: a clear "sent" banner and the
 * numbered next steps.
 *
 * The form it replaces is much taller, so the page shrinks under the reader.
 * Once mounted it scrolls itself into view and takes focus, so nobody has to
 * scroll to find out whether the form went through (and screen readers
 * announce it).
 */
const FormSuccess = ({
  title,
  intro,
  stepsLabel,
  steps,
  note,
  cta,
}: {
  title: string;
  intro: string;
  stepsLabel: string;
  steps: Step[];
  note?: string;
  cta: { to: string; label: string };
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-primary/30 bg-card outline-none"
    >
      <div className="flex items-start gap-4 bg-primary/10 p-6 sm:p-8">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <div>
          <h3 className="mb-1.5 font-display text-2xl font-bold text-foreground sm:text-3xl">{title}</h3>
          <p className="max-w-xl font-body text-base leading-relaxed text-muted-foreground">{intro}</p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <h4 className="mb-5 font-body text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          {stepsLabel}
        </h4>
        <ol className="mb-8 space-y-5">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-primary/40 font-display text-sm font-bold text-primary">
                {i + 1}
              </span>
              <div>
                <p className="font-display text-base font-bold text-foreground">{step.title}</p>
                <p className="font-body text-[15px] leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        {note && (
          <p className="mb-8 rounded-lg border border-border px-4 py-3 font-body text-sm text-muted-foreground">{note}</p>
        )}
        <LocaleLink
          to={cta.to}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          {cta.label}
          <ArrowRight className="h-4 w-4" />
        </LocaleLink>
      </div>
    </div>
  );
};

export default FormSuccess;
