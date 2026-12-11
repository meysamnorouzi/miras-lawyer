"use client";

import { useActionState } from "react";
import { submitConsultation, type ConsultState } from "@/app/actions/consultation";
import { ArrowLeft, Briefcase, ChevronDown, Headset, Lock, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const initial: ConsultState = { status: "idle" };

export function ConsultationForm({
  topics,
  defaultTopic,
  page,
  dark = false,
  compact = false,
}: {
  topics: string[];
  defaultTopic?: string;
  page?: string;
  dark?: boolean;
  /** one-line callback form: name + phone only */
  compact?: boolean;
}) {
  const [state, action, pending] = useActionState(submitConsultation, initial);

  if (state.status === "success") {
    return (
      <div className={cn("flex flex-col items-center justify-center text-center", compact ? "py-2" : "py-10")} role="status">
        <svg viewBox="0 0 52 52" className="size-20 text-sea-300" aria-hidden="true">
          <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.35" />
          <path
            d="M15 27 l7 7 l15 -16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="40"
            strokeDashoffset="40"
            style={{ animation: "check-draw .8s .2s var(--ease-out-expo) forwards" }}
          />
        </svg>
        <p className="mt-5 text-xl font-extrabold">درخواست شما با موفقیت ثبت شد</p>
        <p className={cn("mt-2 max-w-sm leading-8", dark ? "text-ivory/70" : "text-navy-900/65")}>{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};

  if (compact) {
    return (
      <form action={action} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" noValidate>
        <input type="hidden" name="page" value={page ?? ""} />
        <input type="hidden" name="topic" value={defaultTopic ?? ""} />
        <input type="hidden" name="message" value="درخواست تماس فوری" />
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="block">
          <span className="sr-only">نام</span>
          <input name="name" required autoComplete="name" defaultValue={v.name} placeholder="نام شما" className="field" aria-invalid={!!err.name} />
          {err.name && <span className="mt-1 block text-xs text-red-500">{err.name}</span>}
        </label>
        <label className="block">
          <span className="sr-only">شماره تماس</span>
          <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" dir="ltr" defaultValue={v.phone} placeholder="شماره موبایل" className="field text-start placeholder:text-end" aria-invalid={!!err.phone} />
          {err.phone && <span className="mt-1 block text-xs text-red-500">{err.phone}</span>}
        </label>
        <button type="submit" disabled={pending} className="btn btn-primary min-h-[3.3rem] px-7">
          {pending ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Phone aria-hidden="true" className="size-4" />}
          با من تماس بگیرید
        </button>
        {state.status === "error" && !err.name && !err.phone && state.message && (
          <p role="alert" className="text-sm text-red-500 sm:col-span-3">{state.message}</p>
        )}
      </form>
    );
  }

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2" noValidate>
      <input type="hidden" name="page" value={page ?? ""} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="نام و نام خانوادگی" error={err.name}>
        <input name="name" required autoComplete="name" defaultValue={v.name} placeholder="مثلاً: علی محمدی" className="field" aria-invalid={!!err.name} />
      </Field>
      <Field label="شماره تماس" error={err.phone}>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          defaultValue={v.phone}
          placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
          className="field text-start placeholder:text-end"
          aria-invalid={!!err.phone}
        />
      </Field>
      <Field label="موضوع پرونده" error={err.topic} className="sm:col-span-2">
        <div className="relative">
          <select name="topic" defaultValue={v.topic ?? defaultTopic ?? ""} className="field appearance-none pe-10">
            <option value="">انتخاب کنید…</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
            <option value="سایر موارد">سایر موارد</option>
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 opacity-50" />
        </div>
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-bold opacity-80">نوع مشاوره</legend>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["تلفنی", Phone],
              ["حضوری", Briefcase],
              ["آنلاین", Headset],
            ] as const
          ).map(([m, MethodIcon]) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="method" value={m} defaultChecked={(v.method ?? "تلفنی") === m} className="peer sr-only" />
              <span
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-2xl border py-3 text-sm font-bold transition peer-checked:border-sea-500 peer-checked:bg-sea-500 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-sea-300/40",
                  dark ? "border-white/12 bg-white/5" : "border-navy-900/12 bg-white",
                )}
              >
                <MethodIcon aria-hidden="true" className="size-4" />
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="توضیحات (اختیاری)" error={err.message} className="sm:col-span-2">
        <textarea name="message" rows={3} defaultValue={v.message} placeholder="خلاصه‌ای از موضوع پرونده…" className="field resize-none" />
      </Field>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-medium text-red-600 sm:col-span-2 [.on-dark_&]:text-red-300">
          {state.message}
        </p>
      )}

      <div className="flex flex-col items-center gap-3 sm:col-span-2 sm:flex-row sm:justify-between">
        <button type="submit" disabled={pending} className="btn btn-primary w-full sm:w-auto sm:px-10">
          {pending ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              در حال ارسال…
            </>
          ) : (
            <>
              ثبت درخواست مشاوره
              <ArrowLeft aria-hidden="true" className="size-4" />
            </>
          )}
        </button>
        <p className="flex items-center gap-1.5 text-xs opacity-60">
          <Lock aria-hidden="true" className="size-3.5" />
          اطلاعات شما کاملاً محرمانه می‌ماند.
        </p>
      </div>
    </form>
  );
}

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm font-bold opacity-80">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs font-medium text-red-500">{error}</span>}
    </label>
  );
}
