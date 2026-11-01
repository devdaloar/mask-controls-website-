import type { Metadata } from "next";
import TestimonialsPage, { metadata as baseMetadata } from "../testimonials/page";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Client Reviews & Proven Engineering Success Stories",
  description: "Read real client reviews and testimonials on our turnkey automation, bespoke control panels, and expert PLC programming delivered on time.",
  alternates: {
    canonical: "https://maskcontrols.com/testimonial/"
  }
};

export default TestimonialsPage;
