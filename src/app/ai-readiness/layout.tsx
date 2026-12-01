import type { Metadata } from "next";

const title = "Free AI readiness assessment: 10 questions";
const description =
  "Check how ready your organisation is for AI. Answer ten questions on strategy, data, skills and delivery in about four minutes and get an indicative score.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ai-readiness" },
  openGraph: { title, description, url: "/ai-readiness", type: "website" },
};

export default function AiReadinessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
