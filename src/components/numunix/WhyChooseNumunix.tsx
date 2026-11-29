import { House, Wrench, ClipboardCheck, ShieldCheck, Timer, Headset } from "lucide-react";
import { Label } from "./primitives";

const benefits = [
  { title: "Doorstep Service", body: "Convenient repair at your home.", icon: House },
  {
    title: "Skilled Technicians",
    body: "Experienced appliance repair professionals.",
    icon: Wrench,
  },
  { title: "Upfront Pricing", body: "Approve the estimate before repair.", icon: ClipboardCheck },
  {
    title: "Repair Warranty",
    body: "Clear warranty terms on eligible repairs.",
    icon: ShieldCheck,
  },
  { title: "Quick Response", body: "Prompt assistance and booking.", icon: Timer },
  { title: "Customer Support", body: "Direct call and WhatsApp assistance.", icon: Headset },
];

export function WhyChooseNumunix() {
  return (
    <section
      aria-labelledby="why-choose-numunix"
      className="border-t border-border bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="shell">
        <Label tone="light">CARE YOU CAN COUNT ON</Label>
        <h2
          id="why-choose-numunix"
          className="mt-5 text-[clamp(2rem,4.6vw,4.9rem)] font-light leading-[1.08] tracking-[-0.03em] text-navytext"
        >
          Why choose <span className="text-electric">Numunix?</span>
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-5 sm:mt-10 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-12">
          {benefits.map(({ title, body, icon: Icon }) => (
            <article key={title} className="min-w-0 border-t border-border py-6 sm:py-8">
              <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="mb-5 size-7 text-primary sm:size-8"
              />
              <h3 className="text-base font-medium leading-snug text-navytext sm:text-xl">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mutedtext sm:text-base">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
