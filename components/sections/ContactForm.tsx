"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { siteConfig, whatsappUrl } from "@/config/site";
import { contactSchema } from "@/lib/contactSchema";
import { ContactSuccess } from "@/components/sections/ContactSuccess";

type FieldKey = "name" | "email" | "country" | "service" | "message" | "consent";
type FieldErrors = Partial<Record<FieldKey, string>>;

/** DOM order, used to focus the first invalid field. */
const FIELD_ORDER: FieldKey[] = ["name", "email", "country", "service", "message", "consent"];

type Props = {
  locale: string;
  preselectService?: string;
};

export function ContactForm({ locale, preselectService }: Props) {
  const t = useTranslations("contact");
  const tCta = useTranslations("cta");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [startedAt] = useState(() => String(Date.now()));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const services = fd.getAll("service").map(String);

    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      country: String(fd.get("country") ?? "SA"),
      service: services,
      budget: String(fd.get("budget") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") ? true : false,
      website: String(fd.get("website") ?? ""),
      locale,
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
      startedAt,
    };

    // B6: validate with the same zod schema BEFORE any request.
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldKey | undefined;
        if (key && FIELD_ORDER.includes(key) && !errs[key]) {
          errs[key] =
            key === "consent"
              ? t("errors.consent")
              : key === "email"
                ? t("errors.email")
                : key === "message"
                  ? t("errors.messageLength")
                  : t("errors.required");
        }
      }
      setFieldErrors(errs);
      const firstKey = FIELD_ORDER.find((k) => errs[k]);
      if (firstKey) {
        const target =
          firstKey === "service"
            ? form.querySelector<HTMLElement>('input[name="service"]')
            : form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
        target?.focus();
      }
      return;
    }
    setFieldErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setStatus("error");
        setErrorMsg(t("errors.rateLimit"));
        return;
      }

      if (!res.ok) {
        setStatus("error");
        let msg = t("errors.server");
        try {
          const data = (await res.json()) as { message?: string };
          if (data.message) msg = data.message;
        } catch {
          /* keep localized fallback */
        }
        setErrorMsg(msg);
        return;
      }

      setStatus("success");
      window.dispatchEvent(new CustomEvent("izmeel:lead_submitted"));
    } catch {
      setStatus("error");
      setErrorMsg(t("errors.server"));
    }
  }

  if (status === "success") {
    return <ContactSuccess message={t("success")} />;
  }

  const serviceOptions = [
    "website",
    "business-system",
    "mobile-app",
    "saas",
    "not-sure",
  ] as const;

  return (
    <form
      method="POST"
      action="/api/contact"
      onSubmit={onSubmit}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label={t("fields.name")} name="name" required error={fieldErrors.name} />
        <Field label={t("fields.company")} name="company" />
        <Field label={t("fields.email")} name="email" type="email" required error={fieldErrors.email} />
        <Field label={t("fields.phone")} name="phone" type="tel" />
      </div>

      <label className="flex flex-col gap-2">
        <span className="label">{t("fields.country")}</span>
        <select
          name="country"
          required
          defaultValue="SA"
          aria-invalid={fieldErrors.country ? true : undefined}
          aria-describedby={fieldErrors.country ? "err-country" : undefined}
          className="h-12 border border-stone bg-obsidian px-3 text-marble"
        >
          <option value="SA">{t("countries.SA")}</option>
          <option value="EG">{t("countries.EG")}</option>
          <option value="OTHER">{t("countries.OTHER")}</option>
        </select>
        <FieldError id="err-country" message={fieldErrors.country} />
      </label>

      <fieldset aria-describedby={fieldErrors.service ? "err-service" : undefined}>
        <legend className="label mb-3">{t("fields.service")}</legend>
        <div className="flex flex-wrap gap-3">
          {serviceOptions.map((s) => (
            <label key={s} className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="service"
                value={s}
                defaultChecked={
                  preselectService === s ||
                  preselectService === s.replace("-", "") ||
                  (preselectService === "websites" && s === "website") ||
                  (preselectService === "business-systems" && s === "business-system") ||
                  (preselectService === "mobile-apps" && s === "mobile-app")
                }
              />
              {t(`services.${s}`)}
            </label>
          ))}
        </div>
        <FieldError id="err-service" message={fieldErrors.service} />
      </fieldset>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="label">{t("fields.budget")}</span>
          <select name="budget" className="h-12 border border-stone bg-obsidian px-3 text-marble">
            <option value="">{t("budgets.placeholder")}</option>
            <option value="not-sure">{t("budgets.notSure")}</option>
            <option value="have-budget">{t("budgets.haveBudget")}</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="label">{t("fields.timeline")}</span>
          <select name="timeline" className="h-12 border border-stone bg-obsidian px-3 text-marble">
            <option value="">—</option>
            <option value="asap">{t("timelines.asap")}</option>
            <option value="1-3">{t("timelines.1-3")}</option>
            <option value="3-6">{t("timelines.3-6")}</option>
            <option value="exploring">{t("timelines.exploring")}</option>
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="label">{t("fields.message")}</span>
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={2000}
          rows={5}
          placeholder={t("fields.messageHint")}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? "err-message" : undefined}
          className="border border-stone bg-obsidian p-3 text-marble"
        />
        <FieldError id="err-message" message={fieldErrors.message} />
      </label>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1"
            aria-invalid={fieldErrors.consent ? true : undefined}
            aria-describedby={fieldErrors.consent ? "err-consent" : undefined}
          />
          <span>
            {t("fields.consent")}{" "}
            <a href={`/${locale}/privacy`} className="text-edge-teal">
              ({t("fields.privacyLink")})
            </a>
          </span>
        </label>
        <FieldError id="err-consent" message={fieldErrors.consent} />
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {t("fields.website")}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errorMsg ? (
        <p className="text-sm text-edge-teal" role="alert" aria-live="assertive">
          {errorMsg}{" "}
          <a href={whatsappUrl(locale as "en" | "ar")}>{tCta("whatsapp")}</a> ·{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </p>
      ) : null}

      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? t("sending") : t("fields.submit")}
      </Button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-edge-teal" role="alert">
      {message}
    </p>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="label">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `err-${name}` : undefined}
        className="h-12 border border-stone bg-obsidian px-3 text-marble"
      />
      <FieldError id={`err-${name}`} message={error} />
    </label>
  );
}
