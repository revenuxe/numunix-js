import Link from "next/link";
import {
  ClipboardList,
  Search,
  FileCheck2,
  ShieldCheck,
  House,
  Building2,
  Store,
  Users,
  Check,
  ChevronDown,
} from "lucide-react";
import Header from "./Header";
import Hero from "./Hero";
import Footer from "./Footer";
import LogoMarquee from "./LogoMarquee";
import { ContactForm } from "./ContactForm";
import { RepairCategoryCard } from "./RepairCategoryCard";
import { Btn, Heading, Label } from "./primitives";
import { HOMEPAGE_REPAIR, type RepairCategory } from "@/content/homepage-repairs";
import { REPAIR_PAGES } from "@/content/repair-services";
import { REPAIR_HOME_PATHS } from "@/content/category-selection";
import {
  HOMEPAGE_STEPS,
  HOMEPAGE_FAQS,
  HOMEPAGE_AUDIENCES,
} from "@/content/combined-repair-homepage";
import { ARTICLES } from "@/content/articles";

const processIcons = [ClipboardList, Search, FileCheck2, ShieldCheck];
const audienceIcons = [House, Building2, Store, Users];
const guides = ARTICLES.filter((article) =>
  [
    "mobile-repair-before-you-book",
    "laptop-faults-repair-or-replace",
    "appliance-repair-visit-checklist",
  ].includes(article.slug),
);

export function CombinedRepairHomepage() {
  return (
    <div className="bg-ink-900" data-repair-category="all">
      <Header />
      <main>
        <Hero
          headline="Electronics & Appliances"
          accent="Repair in Bangalore"
          intro="From phones and laptops to washing machines, ACs and refrigerators, find the right repair service. Start with a fault assessment, review the estimate and approve work before repairs begin."
          primaryLabel="BOOK A REPAIR"
          primaryHref="#enquiry"
          secondaryLabel="WHAT WE REPAIR"
          secondaryHref="#repair-categories"
        />
        <LogoMarquee />
        <section
          aria-labelledby="repair-guarantee-title"
          className="border-b border-border bg-white py-8 sm:py-10"
        >
          <div className="shell sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div>
              <Label tone="light" className="mb-3">
                OUR REPAIR PROMISE
              </Label>
              <h2
                id="repair-guarantee-title"
                className="text-[28px] font-light leading-[1.12] tracking-normal text-foreground sm:text-4xl"
              >
                6 months of <span className="text-electric">peace of mind.</span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/70">
                Free repair guarantee with your service.
              </p>
            </div>
            <Btn
              as="a"
              href="#enquiry"
              className="mt-5 min-h-12 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:mt-0"
            >
              CLAIM NOW
            </Btn>
          </div>
        </section>
        <section className="border-y border-border bg-white py-6">
          <div className="shell grid grid-cols-2 gap-5 lg:grid-cols-4">
            {[
              "Model-specific assessment",
              "Estimate before approval",
              "Function checks after repair",
              "Care advice at handover",
            ].map((text) => (
              <div key={text} className="flex items-start gap-2 text-sm text-navytext sm:text-base">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="repair-categories" className="section-pad scroll-mt-24 bg-paper">
          <div className="shell">
            <Label tone="light">ELECTRONICS & HOME APPLIANCE REPAIR</Label>
            <Heading tone="light" className="mt-5 max-w-[20ch]">
              What needs repairing?
            </Heading>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-mutedtext">
              Find electronics and home appliance repair services in Bangalore. Choose your device
              below to see common faults, diagnostic checks and what to prepare before booking.
            </p>
            <nav aria-label="Repair categories" className="mt-7 flex flex-wrap gap-3">
              <a
                href="#electronics-services"
                className="rounded-full border border-primary bg-primary px-5 py-3 text-base text-primary-foreground"
              >
                Electronics
              </a>
              <a
                href="#appliances-services"
                className="rounded-full border border-border bg-white px-5 py-3 text-base text-navytext"
              >
                Appliances
              </a>
            </nav>
            {(["electronics", "appliances"] as RepairCategory[]).map((category) => (
              <div key={category} id={`${category}-services`} className="mt-12 scroll-mt-28">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h3 className="text-3xl font-light text-navytext sm:text-4xl">
                      {category === "electronics" ? "Electronics repair" : "Home appliance repair"}
                    </h3>
                    <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-mutedtext">
                      {HOMEPAGE_REPAIR[category].overview}
                    </p>
                  </div>
                  <Link
                    href={REPAIR_HOME_PATHS[category]}
                    className="text-base font-medium text-primary underline underline-offset-4"
                  >
                    Explore {category}
                  </Link>
                </div>
                <div
                  data-service-grid={category}
                  className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
                >
                  {REPAIR_PAGES.filter((service) => service.category === category).map(
                    (service, index) => (
                      <RepairCategoryCard
                        key={service.slug}
                        slug={service.slug}
                        category={category}
                        index={index}
                        headingLevel="h4"
                        name={service.name}
                        phase={service.kind === "drive" ? "RECOVERY" : "REPAIR"}
                        detail={service.checks[0] ?? "MODEL-SPECIFIC CHECKS"}
                      />
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="how-we-work" className="section-pad bg-[#07152d]">
          <div className="shell">
            <Label>HOW WE WORK</Label>
            <Heading className="mt-5 max-w-[20ch]">
              From the first symptom to the final check.
            </Heading>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-300">
              A phone that will not charge and a refrigerator that will not cool need different
              checks. The process starts with understanding your product and agreeing on the work.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOMEPAGE_STEPS.map((step, index) => {
                const Icon = processIcons[index]!;
                return (
                  <article
                    key={step.href}
                    className="rounded-2xl border border-white/15 bg-white/5 p-6"
                  >
                    <Icon aria-hidden="true" className="size-8 text-blue-300" />
                    <h3 className="mt-6 text-xl font-medium text-white">
                      <Link href={step.href} className="hover:underline">
                        {step.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{step.body}</p>
                  </article>
                );
              })}
            </div>
            <Link
              href="/repair-process"
              className="mt-8 inline-flex text-base text-blue-200 underline underline-offset-4"
            >
              Read the full repair process
            </Link>
          </div>
        </section>
        <section className="section-pad bg-white">
          <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Label tone="light">DIAGNOSIS BEFORE DECISIONS</Label>
              <Heading tone="light" className="mt-5">
                Describe the symptom. Understand the cause.
              </Heading>
              <p className="mt-5 text-base leading-relaxed text-mutedtext">
                The same symptom can have several causes. A device that will not start may have a
                power, battery or board fault. An appliance that stops mid-cycle may need checks of
                its water supply, controls or motor before a part is recommended.
              </p>
              <Link
                href="/repair-diagnostics"
                className="mt-6 inline-flex text-base text-primary underline underline-offset-4"
              >
                Explore fault diagnosis
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [
                  "Power & charging",
                  "Intermittent startup, battery drain or no power: share when the fault occurs and which chargers or power sources have been tried.",
                ],
                [
                  "Cooling & airflow",
                  "Warm fridges, weak AC cooling or overheating laptops: note unusual sounds, leaks and how long the equipment runs before symptoms appear.",
                ],
                [
                  "Display & connectivity",
                  "No picture, touch faults or offline CCTV: note whether power indicators, sound, recording or other functions still work.",
                ],
                [
                  "Water, drainage & cycles",
                  "Washers or purifiers with leaks, poor flow or stopped cycles: share the error code and where the water appears without opening the equipment.",
                ],
              ].map(([title, body]) => (
                <article key={title} className="rounded-2xl border border-border bg-paper p-6">
                  <Search aria-hidden="true" className="size-6 text-primary" />
                  <h3 className="mt-4 text-xl text-navytext">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-mutedtext">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-pad border-y border-border bg-paper">
          <div className="shell">
            <Label tone="light">REPAIR OR REPLACE?</Label>
            <Heading tone="light" className="mt-5 max-w-[23ch]">
              Make the decision with the details in front of you.
            </Heading>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <p className="text-base leading-relaxed text-mutedtext">
                A repair decision should consider more than one faulty part. The product's age,
                overall condition, previous work and parts availability all matter. Discuss the
                diagnosed cause and what the proposed repair can reasonably address before deciding.
              </p>
              <ul className="space-y-4">
                {[
                  "Ask what has been diagnosed and which checks support it.",
                  "Review parts options, the estimate and any remaining limitations.",
                  "Confirm the expected timeline and terms for the particular work.",
                  "Compare the repair with replacement before giving approval.",
                ].map((text) => (
                  <li key={text} className="flex gap-3 text-base text-navytext">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="section-pad bg-white">
          <div className="shell">
            <Label tone="light">WHO WE HELP</Label>
            <Heading tone="light" className="mt-5">
              Care for everyday spaces.
            </Heading>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-mutedtext">
              Plan repair enquiries for personal devices, domestic appliances and shared essentials.
              Confirm the product and service scope for each location.
            </p>
            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOMEPAGE_AUDIENCES.map((audience, index) => {
                const Icon = audienceIcons[index]!;
                return (
                  <article key={audience.slug} className="rounded-2xl border border-border p-6">
                    <Icon aria-hidden="true" className="size-8 text-primary" />
                    <h3 className="mt-5 text-xl text-navytext">
                      <Link href={`/who-we-serve/${audience.slug}`} className="hover:underline">
                        {audience.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-mutedtext">{audience.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section-pad bg-paper">
          <div className="shell">
            <Label tone="light">BEFORE YOU BOOK</Label>
            <Heading tone="light" className="mt-5">
              A little preparation helps.
            </Heading>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {guides.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <ClipboardList aria-hidden="true" className="size-7 text-primary" />
                  <h3 className="mt-5 text-xl text-navytext">
                    <Link href={`/repair-guides/${article.slug}`} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-mutedtext">{article.excerpt}</p>
                  <Link
                    href={`/repair-guides/${article.slug}`}
                    className="mt-5 inline-flex text-base text-primary underline underline-offset-4"
                  >
                    Read the repair guide
                  </Link>
                </article>
              ))}
            </div>
            <p className="mt-7 max-w-[75ch] text-base leading-relaxed text-mutedtext">
              If you notice a burning smell, exposed wiring or suspected electrical damage, stop
              using the equipment and request professional assessment.{" "}
              <Link href="/repair-safety" className="text-primary underline underline-offset-4">
                Read device and electrical safety guidance.
              </Link>
            </p>
          </div>
        </section>
        <section id="repair-faqs" className="section-pad bg-white">
          <div className="shell grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <Label tone="light">REPAIR QUESTIONS, ANSWERED</Label>
              <Heading tone="light" className="mt-5">
                Before you decide.
              </Heading>
              <p className="mt-5 text-base leading-relaxed text-mutedtext">
                Practical answers about electronics and appliance repair in Bangalore, visit
                arrangements, estimates and handover.
              </p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {HOMEPAGE_FAQS.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-medium text-navytext sm:text-lg [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className="mt-1 size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 pr-5 text-base leading-relaxed text-mutedtext">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="enquiry" className="section-pad scroll-mt-24 bg-paper">
          <div className="shell grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <Label tone="light">BOOK A REPAIR ASSESSMENT</Label>
              <Heading tone="light" className="mt-5">
                Your next step starts here.
              </Heading>
              <p className="mt-5 text-base leading-relaxed text-mutedtext">
                Choose an electronics or appliance service, then share the model, symptoms, area and
                PIN code. We can discuss the assessment, location requirements and applicable
                charges before you agree to the next step.
              </p>
              <p className="mt-5 text-base leading-relaxed text-mutedtext">
                Not sure which service fits? Choose �Not sure yet� in the form and describe what is
                happening.
              </p>
            </div>
            <ContactForm allCategories />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
