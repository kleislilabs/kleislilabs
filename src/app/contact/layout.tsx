import type { Metadata } from "next";

const title = "Contact KleisliLabs: book a 30-minute AI project call";
const description =
  "Book a 30-minute call or email us about your AI project. We aim to reply within one working day with questions or a suggested next step.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", type: "website" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
