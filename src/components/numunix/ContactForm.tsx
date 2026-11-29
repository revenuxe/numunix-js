"use client";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createRepairBooking } from "@/lib/bookings.functions";

import { useRouter } from "next/navigation";
import { useCategory } from "./category";
import { REPAIR_SERVICES } from "@/content/homepage-repairs";
import { REPAIR_PAGES } from "@/content/repair-services";
import { CONTACT } from "@/content/site";
import { Button } from "@/components/ui/button";
import { BrandSelect } from "./BrandSelect";
import { emitRepairEvent } from "@/lib/repair-events";
import { VISIT_CHARGE_POLICY } from "@/content/repair-visit-policy";

const fieldClass =
  "mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-[#dbe5f2] bg-[#f8fafc] px-4 py-3 text-base font-normal text-[#102a63] outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-[#2563eb]/10 placeholder:text-[#8190aa]";
const labelClass = "block min-w-0 text-sm font-medium text-[#102a63]";

export function ContactForm({
  initialDescription = "",
  initialService = "",
  brandSelection,
  allCategories = false,
}: {
  allCategories?: boolean;
  initialDescription?: string;
  initialService?: string;
  brandSelection?: { brand: string } | undefined;
} = {}) {
  const submitBooking = createRepairBooking;
  const router = useRouter();
  const ctx = useCategory();
  const baseOptions = REPAIR_PAGES.filter(
    (item) => allCategories || item.category === (ctx?.category ?? "electronics"),
  );
  const serviceOptions =
    initialService && !baseOptions.some((item) => item.name === initialService)
      ? [{ slug: "requested-repair", name: initialService }, ...baseOptions]
      : baseOptions;
  const submitting = useRef(false);
  const started = useRef(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [selectedService, setSelectedService] = useState(initialService);
  const [brand, setBrand] = useState("");
  useEffect(() => {
    setSelectedService(initialService);
    setBrand(brandSelection?.brand ?? "");
  }, [initialService, ctx?.category, brandSelection]);
  useEffect(() => {
    if (brandSelection) {
      setSelectedService(initialService);
      setBrand(brandSelection.brand);
      setStatus("idle");
    }
  }, [brandSelection, initialService]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (!brand) {
      setError("Please select a brand, or choose Other brand / Not sure.");
      setStatus("error");
      document.getElementById("contact-brand")?.focus();
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries());
    const source = window.location.pathname;
    submitting.current = true;
    setStatus("pending");
    try {
      // Keep schema/validator code out of the initial public-page download.
      // Acquire the submission lock before awaiting the chunk to prevent duplicate writes.
      const { enquirySchema } = await import("@/lib/enquiry-schema");
      const parsed = enquirySchema.safeParse({ ...values, source });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Please check your details.");
        setStatus("error");
        return;
      }
      const receipt = await submitBooking({ data: { ...values, source: parsed.data.source } });
      if ("error" in receipt) throw new Error(receipt.error);
      emitRepairEvent("enquiry_success", receipt.service);
      form.reset();
      setBrand("");
      setSelectedService(initialService);
      setStatus("success");
      router.push(
        `/thank-you?${new URLSearchParams({ booking: receipt.reference, service: receipt.service })}`,
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please try again later.");
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      id="enquiry"
      method="post"
      onSubmit={handleSubmit}
      onFocusCapture={() => {
        if (!started.current) {
          started.current = true;
          emitRepairEvent("enquiry_start", selectedService);
        }
      }}
      aria-busy={status === "pending"}
      onChange={() => {
        if (status !== "pending") setStatus("idle");
      }}
      className="scroll-mt-56 rounded-[24px] border border-[#dbe5f2] bg-white p-5 shadow-[0_24px_70px_-45px_rgba(16,42,99,0.25)] sm:p-8"
    >
      <h2 className="text-2xl font-medium tracking-tight text-[#102a63]">
        Tell us what needs repairing.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#5d76a3]">
        A few details are enough to start. Fields marked * are required.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[#5d76a3]">{VISIT_CHARGE_POLICY}</p>
      <fieldset disabled={status === "pending"} className="mt-7 grid min-w-0 gap-5 sm:grid-cols-2">
        <label className={labelClass} htmlFor="contact-name">
          Name *
          <input
            className={fieldClass}
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <label className={labelClass} htmlFor="contact-phone">
          Phone number *
          <input
            className={fieldClass}
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
            maxLength={25}
            pattern={String.raw`[+0-9\(\) .\-]{7,25}`}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
        </label>
        <label className={labelClass} htmlFor="contact-service">
          Service *
          <select
            className={fieldClass}
            key={ctx?.category ?? "electronics"}
            id="contact-service"
            name="service"
            value={selectedService}
            onChange={(event) => {
              setSelectedService(event.target.value);
              setBrand("");
              emitRepairEvent("service_selection", event.target.value);
            }}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((feature) => (
              <option key={feature.slug} value={feature.name}>
                {feature.name}
              </option>
            ))}
            <option value="Help me decide">Not sure yet, help me decide</option>
          </select>
        </label>
        <BrandSelect
          disabled={!hydrated || status === "pending"}
          service={selectedService}
          value={brand}
          onChange={(value) => {
            setBrand(value);
            setStatus("idle");
          }}
        />
        <label className={labelClass} htmlFor="contact-timeline">
          Preferred service timing
          <select
            className={fieldClass}
            id="contact-timeline"
            name="timeline"
            defaultValue="Flexible"
          >
            <option>Flexible</option>
            <option>As soon as possible</option>
            <option>Today if available</option>
            <option>Within a week</option>
            <option>Schedule a visit</option>
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`} htmlFor="contact-description">
          Fault description <span className="font-normal text-[#5d76a3]">(optional)</span>
          <textarea
            className={`${fieldClass} min-h-32 resize-y`}
            id="contact-description"
            name="description"
            defaultValue={initialDescription}
            rows={4}
            maxLength={1500}
            placeholder="Share the model, issue, location and any damage or error codes."
          />
        </label>
      </fieldset>
      <p id="contact-delivery" className="mt-5 text-sm leading-relaxed text-[#5d76a3]">
        Share your details and our team will follow up about your repair.
      </p>
      <Button
        type="submit"
        disabled={!hydrated || status === "pending"}
        aria-describedby="contact-delivery"
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#1e4ed8] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#2563eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "pending" ? "Sending enquiry…" : "Submit enquiry"}{" "}
        <ArrowUpRight size={18} aria-hidden="true" />
      </Button>
      {status === "success" && (
        <p role="status" className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
          Thank you. Your enquiry has been received. Our team will contact you to discuss the next
          steps.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">
          {error}{" "}
          <a href={CONTACT.emailHref} className="underline">
            Email us
          </a>
        </p>
      )}
      <p className="mt-4 text-xs leading-relaxed text-[#5d76a3]">
        We’ll use your details to respond to your enquiry.{" "}
        <a href="/privacy" className="underline underline-offset-2">
          Privacy policy
        </a>
      </p>
    </form>
  );
}
