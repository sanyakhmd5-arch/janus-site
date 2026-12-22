"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Loader2,
  User,
  Mail,
  Phone,
  Briefcase,
  Layers,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { CONTACT_V2, CONTACT_V2_SERVICE_OPTIONS, CONTACT_V2_PREFILL_MAP, CONTACT_V2_SERVICE_SLUGS } from "@/data/contact";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ============================================================
   Contact form (janus-contact-v2 rebuild, owner prompt §2.4).

   · Six fields, two-column grid on desktop.
   · Validates on blur (small Arabic error under each field).
   · Phone is REQUIRED (dir=ltr, inputMode=tel).
   · Submit → «جارٍ الإرسال…» + spinner → success state shown
     INSIDE the card (check icon + exact message) with the form
     kept visible underneath — no page clear, no new window.
   · Same endpoint as before: POST /api/contact (rate-limited,
     honeypot, UTM capture, DB lead) — the existing mechanism.
   ============================================================ */

type FormValues = z.infer<ReturnType<typeof buildSchema>>;

function buildSchema(lang: "ar" | "en") {
  const E = CONTACT_V2.errors;
  const t = (v: L<string>) => (lang === "ar" ? v.ar : v.en);
  /* URL rejection mirrors the server rule (§6.3) for instant feedback */
  const noLinks = z
    .string()
    .refine((v) => !/(?:https?:\/\/|www\.)\S+/i.test(v), {
      message: lang === "ar" ? "يُرجى عدم إضافة روابط داخل هذا الحقل." : "Please do not include links in this field.",
    });
  return z.object({
    name: z.string().min(2, { message: t(E.name) }).pipe(noLinks),
    email: z.string().email({ message: t(E.email) }),
    phone: z
      .string()
      .min(7, { message: t(E.phone) })
      .regex(/^[+\d][\d\s\-()]{6,19}$/, { message: t(E.phone) }),
    company: z.string().optional().pipe(noLinks.optional()),
    service: z.string().min(1, { message: t(E.service) }),
    details: z.string().min(10, { message: t(E.details) }).pipe(noLinks),
  });
}

function FieldIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      className="pointer-events-none absolute inset-y-0 start-4 grid place-items-center text-muted-foreground/70"
      aria-hidden="true"
    >
      <Icon className="size-[17px]" strokeWidth={1.8} />
    </span>
  );
}

export function ContactForm({
  prefillService = "",
  prefillPkg = "",
}: {
  prefillService?: string;
  prefillPkg?: string;
}) {
  const { tr, lang, isAr } = useLang();
  const [sent, setSent] = useState(false);

  const schema = useMemo(() => buildSchema(lang), [lang]);

  /* Honeypot (Phase 1, spec §3): invisible to humans; the server
     silently discards submissions that fill it. */
  const honeypotRef = useRef<HTMLInputElement | null>(null);

  /* form render timestamp — the server's minimum-submission-time
     gate (round-two §6.3) uses it */
  const startedAtRef = useRef<number>(Date.now());

  /* UTM capture (Phase 1): read once from the landing URL. */
  const [utm, setUtm] = useState({ source: "", medium: "", campaign: "" });
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const grab = (k: string) => (p.get(k) ?? "").slice(0, 120);
    setUtm({ source: grab("utm_source"), medium: grab("utm_medium"), campaign: grab("utm_campaign") });
  }, []);

  /* Prefill: accepts both v2 slugs and legacy service slugs (mapped
     to the nearest v2 category) so older /contact?service=… links
     and package CTAs keep working with the six-option select. */
  const prefill =
    prefillService &&
    (CONTACT_V2_SERVICE_SLUGS.includes(prefillService) ||
      CONTACT_V2_PREFILL_MAP[prefillService])
      ? CONTACT_V2_PREFILL_MAP[prefillService] ?? prefillService
      : "";

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur", /* validate when the user leaves a field (§2.4) */
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: prefill,
      details: prefillPkg
        ? `${isAr ? `الباقة المختارة: ${prefillPkg}` : `Selected package: ${prefillPkg}`}\n\n`
        : "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          lang,
          pkg: prefillPkg || null,
          pageUrl:
            typeof window !== "undefined"
              ? window.location.pathname + window.location.search
              : null,
          utmSource: utm.source || null,
          utmMedium: utm.medium || null,
          utmCampaign: utm.campaign || null,
          companyWebsite: honeypotRef.current?.value ?? "",
          formStartedAt: startedAtRef.current,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSent(true);
    } catch {
      form.setError("root", { message: tr(CONTACT_V2.errors.general) });
    }
  };

  const F = CONTACT_V2.fields;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="cv-form"
      >
        {/* honeypot — invisible to humans, off-screen for bots */}
        <input
          ref={honeypotRef}
          type="text"
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{
            position: "absolute",
            insetInlineStart: "-9999px",
            width: "1px",
            height: "1px",
            opacity: 0,
            overflow: "hidden",
          }}
        />

        {/* Success state — inside the card, above the form (§2.4):
            the form stays visible underneath. */}
        {sent && (
          <div role="status" className="cv-form__success">
            <CheckCircle2
              className="size-8 shrink-0"
              strokeWidth={1.5}
              style={{ color: "var(--cyan-blue)" }}
              aria-hidden="true"
            />
            <p className="text-[15px] font-bold leading-7">
              {tr(CONTACT_V2.form.success)}
            </p>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.name)} <span className="text-gold">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FieldIcon icon={User} />
                    <Input
                      placeholder={tr(F.namePh)}
                      className="h-12 ps-11 rounded-xl border bg-transparent text-[15px] focus-visible:ring-gold/40"
                      style={{ borderColor: "var(--border)" }}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.email)} <span className="text-gold">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FieldIcon icon={Mail} />
                    <Input
                      type="email"
                      dir="ltr"
                      placeholder="name@company.com"
                      className="h-12 ps-11 rounded-xl border bg-transparent text-[15px] focus-visible:ring-gold/40"
                      style={{ borderColor: "var(--border)" }}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.phone)} <span className="text-gold">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FieldIcon icon={Phone} />
                    <Input
                      type="tel"
                      dir="ltr"
                      inputMode="tel"
                      placeholder={tr(F.phonePh)}
                      className="h-12 ps-11 rounded-xl border bg-transparent text-[15px] focus-visible:ring-gold/40"
                      style={{ borderColor: "var(--border)" }}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.company)}
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <FieldIcon icon={Briefcase} />
                    <Input
                      placeholder={tr(F.companyPh)}
                      className="h-12 ps-11 rounded-xl border bg-transparent text-[15px] focus-visible:ring-gold/40"
                      style={{ borderColor: "var(--border)" }}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.service)} <span className="text-gold">*</span>
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <div className="relative">
                      <FieldIcon icon={Layers} />
                      <SelectTrigger className="h-12 w-full ps-11 rounded-xl border bg-transparent text-[15px] focus-visible:ring-gold/40">
                        <SelectValue placeholder={tr(F.servicePh)}>
                          {field.value
                            ? CONTACT_V2_SERVICE_OPTIONS.find(
                                (o) => o.slug === field.value,
                              )?.label[lang]
                            : undefined}
                        </SelectValue>
                      </SelectTrigger>
                    </div>
                  </FormControl>
                  <SelectContent className="rounded-xl border bg-popover text-popover-foreground">
                    {CONTACT_V2_SERVICE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.slug} value={opt.slug}>
                        {opt.label[lang]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel className="text-[13px] font-bold">
                  {tr(F.details)} <span className="text-gold">*</span>
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <span
                      className="pointer-events-none absolute top-4 start-4 text-muted-foreground/70"
                      aria-hidden="true"
                    >
                      <PenLine className="size-[17px]" strokeWidth={1.8} />
                    </span>
                    <Textarea
                      rows={5}
                      placeholder={tr(F.detailsPh)}
                      className="min-h-[132px] ps-11 rounded-xl border bg-transparent text-[15px] leading-8 focus-visible:ring-gold/40"
                      style={{ borderColor: "var(--border)" }}
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />
        </div>

        {form.formState.errors.root && (
          <p role="alert" className="mt-5 text-sm font-semibold text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="btn-janus whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="sweep" aria-hidden />
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {tr(CONTACT_V2.form.submitting)}
              </>
            ) : (
              tr(CONTACT_V2.form.submit)
            )}
          </button>
          <p className="max-w-xs text-[12.5px] leading-6 text-muted-foreground">
            {tr(CONTACT_V2.form.consent)}
          </p>
        </div>
      </form>
    </Form>
  );
}
