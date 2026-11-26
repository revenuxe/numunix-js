import { VISIT_CHARGE_POLICY } from "./repair-visit-policy";

export const HOMEPAGE_STEPS = [
  {
    title: "Tell us what happened",
    body: "Choose your repair service and share the model, symptoms, area and PIN code. Mention liquid exposure, error messages or previous repairs so the assessment starts with useful details.",
    href: "/repair-assessment",
  },
  {
    title: "Arrange the assessment",
    body: "We discuss the service scope and whether the device needs a bench assessment or the appliance can be checked at your location. Visit and inspection charges are confirmed before you agree.",
    href: "/repair-diagnostics",
  },
  {
    title: "Approve the repair plan",
    body: "Review the diagnosed fault, proposed parts, estimate and expected next steps. Ask about parts options and any repair limitations before approving the work.",
    href: "/repair-process/repair-estimate",
  },
  {
    title: "Test, hand over, care",
    body: "Review the relevant function checks after repair. Confirm any remaining issues, care instructions and the terms applicable to the completed work before handover.",
    href: "/repair-aftercare",
  },
];
export const HOMEPAGE_FAQS = [
  {
    question: "What electronics and appliances does Numunix repair in Bangalore?",
    answer:
      "Explore mobile phones, laptops, desktops, tablets, TVs, audio equipment, gaming consoles, data recovery and CCTV services. Home appliance enquiries include washing machines, ACs, refrigerators, microwaves, water purifiers, inverters, UPS units, fans and electrical fittings. The exact repair scope depends on the model, fault and parts availability.",
  },
  {
    question: "Can I request a doorstep appliance assessment?",
    answer:
      "Share the appliance model, fault, area and PIN code when enquiring. Visit arrangements depend on your location and the work required. Some repairs need further workshop assessment, which should be discussed before the appliance or device is moved.",
  },
  {
    question: "How much does a repair or inspection cost?",
    answer: `${VISIT_CHARGE_POLICY} The repair estimate depends on the diagnosed fault, model, parts and work required. Review the proposed work before approving a repair.`,
  },
  {
    question: "How long will my electronics or appliance repair take?",
    answer:
      "Timing depends on diagnosis, parts availability and the checks needed after repair. Share the model and symptoms first, then ask for the expected assessment and repair timeline. A completion time cannot be confirmed from symptoms alone.",
  },
  {
    question: "Is Numunix an authorized brand service centre?",
    answer:
      "Numunix is an independent repair service provider, not an authorized service centre for any brand. Brand names identify the devices and appliances involved. If your product is under manufacturer warranty, check the manufacturer's support options before approving independent work.",
  },
  {
    question: "What should I prepare before a repair visit or device handover?",
    answer:
      "Note the model, symptoms and any error codes. Back up accessible data on phones and computers, and agree on any access needed for testing. For appliances, keep the installed area accessible. Stop using equipment with exposed wiring, burning smells or suspected electrical damage and request professional assessment.",
  },
  {
    question: "Should I repair the product or replace it?",
    answer:
      "Compare the estimate with the product's age, condition, parts availability and likely usefulness after repair. Ask which fault has been confirmed and which limitations would remain. Assessment helps you decide whether the proposed repair makes sense for your product.",
  },
  {
    question: "What checks and warranty terms should I confirm after repair?",
    answer:
      "Ask which functions were tested and whether any faults remain. Confirm the terms for the particular parts and work, including any exclusions, before approval. Keep the repair details and follow the model-specific care advice supplied at handover.",
  },
];
export const HOMEPAGE_AUDIENCES = [
  {
    name: "Homes & individuals",
    slug: "homes",
    body: "Everyday electronics, laundry, cooling and kitchen appliances. Share the model and symptoms to plan the next step.",
  },
  {
    name: "Offices & workspaces",
    slug: "offices",
    body: "Computers, CCTV, office cooling and pantry appliances. Coordinate access and testing around working hours.",
  },
  {
    name: "Shops & hospitality",
    slug: "hospitality",
    body: "Guest-room electronics and domestic laundry, cooling and kitchen equipment. Confirm each model and the service scope first.",
  },
  {
    name: "Apartments & communities",
    slug: "communities",
    body: "Shared CCTV, purifiers, fans and domestic appliances. Coordinate enquiries and visits through a community contact.",
  },
];
