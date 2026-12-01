import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Lightbulb, Target } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/Section";
import { CtaSection } from "@/components/ui/CtaSection";
import { Button } from "@/components/ui/button";
import { CalCta } from "@/components/CalCta";
import { TeamMember } from "@/components/about/TeamMember";

const aboutTitle = "About KleisliLabs: the AI team and how we run projects";
const aboutDescription =
  "Meet the KleisliLabs team and see how we run AI projects: a 30-minute call, a written scope, a pilot on your data and a review against a measure.";

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: { title: aboutTitle, description: aboutDescription, url: "/about", type: "website" },
};

// Every statement on this page must be something the company can show evidence for.
// Do not add client counts, funding outcomes, savings figures or "Fortune 500" style
// claims unless a dated source exists and the client has agreed in writing.

const services = [
  {
    icon: Bot,
    title: "Custom AI development",
    description:
      "Machine learning models, automation and data-analysis tools built around a specific requirement.",
  },
  {
    icon: Lightbulb,
    title: "AI strategy consulting",
    description:
      "Help deciding where AI is worth using in your organisation, including feasibility checks before any build starts.",
  },
  {
    icon: Target,
    title: "Integration and support",
    description:
      "Connecting AI components to the systems you already run, and supporting them once they are live.",
  },
];

const steps = [
  {
    title: "Discovery call",
    description: "A 30-minute conversation about the problem, the data you hold and what a good result looks like.",
  },
  {
    title: "Scoping",
    description: "We agree the goal, the success measure, the risks and what is out of scope, in writing.",
  },
  {
    title: "Pilot build",
    description: "Short iterations with a working demonstration at the end of each one.",
  },
  {
    title: "Review and handover",
    description: "We review the results against the agreed measure, then hand over or continue with support.",
  },
];

const principles = [
  {
    title: "Start small and measure",
    description: "A small pilot with a clear measure tells you more than a large plan. We expand only once the first result is understood.",
  },
  {
    title: "Be explicit about limits",
    description: "We describe what a system can and cannot do, how it was tested and where a person should still check the output.",
  },
  {
    title: "Plan for operation",
    description: "A model that works in a demonstration still needs monitoring, evaluation and an owner. We scope that from the start.",
  },
];

const teamMembers = [
  {
    name: "Parvez Akhtar",
    role: "Founder and AI Strategist",
    bio: "Works on AI strategy, enterprise architecture and product innovation.",
    expertise: ["AI Strategy", "Enterprise Architecture", "Venture Building", "Product Innovation"],
    social: { linkedin: "https://www.linkedin.com/in/parvezakhtar/" },
  },
  {
    name: "Sumukh Upadhya",
    role: "Co-Founder and Technical Architect",
    bio: "Works on distributed systems, MLOps and cloud architecture for AI workloads.",
    expertise: ["Distributed Systems", "MLOps", "Cloud Architecture", "Performance Engineering"],
    social: { linkedin: "https://www.linkedin.com/in/sumukhupadhya/" },
  },
  {
    name: "Saurabh Sharma",
    role: "Head of AI Innovation",
    bio: "Works on deep learning, computer vision and natural language processing.",
    expertise: ["Deep Learning", "Computer Vision", "NLP", "Product Strategy"],
    social: { linkedin: "https://www.linkedin.com/in/saurshaz/" },
  },
  {
    name: "Kumar Roshan",
    role: "Principal Engineer",
    bio: "Works on data engineering, real-time systems and enterprise integration.",
    expertise: ["Data Engineering", "Real-time Systems", "Enterprise Integration", "DevOps"],
    social: { linkedin: "https://www.linkedin.com/in/kumarroshan2006" },
  },
];

export default function AboutUsPage() {
  return (
    <Layout>
      <Container className="py-6 sm:py-8">
        <PageHeader
          title="About KleisliLabs"
          description="We design and build AI applications, and we advise teams on where AI is worth using. This page explains what we do, how we work and who is on the team."
        />

        <div className="mt-12 space-y-16">
          <Section spacing="none" aria-labelledby="what-we-do">
            <h2 id="what-we-do" className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">
              What we do
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="rounded-lg border p-6">
                  <service.icon className="h-6 w-6 text-primary mb-3" aria-hidden="true" />
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section spacing="none" aria-labelledby="how-we-work">
            <h2 id="how-we-work" className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">
              How we work
            </h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              This is our usual plan. It is a starting point, and the real timeline depends on scope.
              We plan a discovery-to-pilot path of about four weeks for a focused problem.
            </p>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-lg border p-6">
                  <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
                  <h3 className="text-lg font-semibold mt-1 mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section spacing="none" aria-labelledby="principles">
            <h2 id="principles" className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">
              Principles
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {principles.map((item) => (
                <div key={item.title} className="rounded-lg border p-6">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section spacing="none" aria-labelledby="team">
            <h2 id="team" className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">
              Team
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <TeamMember key={member.name} {...member} />
              ))}
            </div>
          </Section>

          <CtaSection
            variant="primary"
            size="lg"
            title="Talk to us about your project"
            description="Book a 30-minute discovery call, or read how we think about AI projects on the blog."
            actions={
              <>
                <CalCta size="lg">
                  Book a 30-minute call
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </CalCta>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/blog">Read the blog</Link>
                </Button>
              </>
            }
          />
        </div>
      </Container>
    </Layout>
  );
}
