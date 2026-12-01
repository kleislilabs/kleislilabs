"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Layout } from "@/components/layout/Layout";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Database, Users, Target, Rocket, Home } from "lucide-react";
import { AssessmentIntro } from "@/components/ai-readiness/AssessmentIntro";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// The form (about 770 lines) and the results view (with the PDF generator) are only needed
// after the visitor clicks Start, so they load on demand instead of with the intro page.
const stepFallback = (
  <div className="py-16 text-center text-muted-foreground" role="status">
    Loading…
  </div>
);
const AssessmentForm = dynamic(
  () => import("@/components/ai-readiness/AssessmentForm").then((m) => m.AssessmentForm),
  { ssr: false, loading: () => stepFallback }
);
const AssessmentResults = dynamic(
  () => import("@/components/ai-readiness/AssessmentResults").then((m) => m.AssessmentResults),
  { ssr: false, loading: () => stepFallback }
);

interface AssessmentData {
  answers: Record<string, string | string[]>;
  email: string;
  completedAt: string;
  score: number;
}

// These four areas match the categories the ten questions actually use
// (src/lib/assessment-questions.ts). Update both together.
const coveredAreas = [
  { icon: Target, title: "Business strategy", description: "Your AI objectives and use cases" },
  { icon: Database, title: "Data and infrastructure", description: "Data quality and your technical foundation" },
  { icon: Users, title: "Skills and culture", description: "Team capability and leadership support" },
  { icon: Rocket, title: "Implementation readiness", description: "Budget, timeline and delivery capacity" },
];

const scrollToTop = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};

export default function AIReadinessPage() {
  const [assessmentState, setAssessmentState] = useState<"intro" | "assessment" | "results">("intro");
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

  const handleStartAssessment = () => {
    setAssessmentState("assessment");
    scrollToTop();
  };

  const handleAssessmentComplete = (data: AssessmentData) => {
    setAssessmentData(data);
    setAssessmentState("results");
    scrollToTop();
  };

  const handleRestartAssessment = () => {
    setAssessmentData(null);
    setAssessmentState("intro");
  };

  return (
    <Layout>
      <Section spacing="sm" container={false}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/" className="flex items-center gap-1">
                    <Home className="h-4 w-4" aria-hidden="true" />
                    <span>Home</span>
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {assessmentState === "intro" ? (
                  <BreadcrumbPage>AI readiness self-assessment</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <button type="button" onClick={handleRestartAssessment}>
                      AI readiness self-assessment
                    </button>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {assessmentState !== "intro" && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{assessmentState === "assessment" ? "Questions" : "Results"}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </Section>

      {assessmentState === "intro" && (
        <>
          <Section spacing="lg" className="text-center" container={false}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto space-y-6">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  AI readiness self-assessment
                </h1>
                <p className="text-lg text-muted-foreground">
                  Answer ten questions to get an indicative score and general guidance on where to look
                  first. It takes about four minutes.
                </p>
                <div className="pt-2">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-3" onClick={handleStartAssessment}>
                    Start the assessment
                    <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </Section>

          <Section spacing="lg" background="muted" container={false}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">What the questions cover</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  The ten questions fall into four areas. The result is one total score.
                </p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 max-w-4xl mx-auto">
                {coveredAreas.map((area) => (
                  <li key={area.title}>
                    <Card className="h-full">
                      <CardHeader className="pb-3">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <area.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-base font-semibold">{area.title}</CardTitle>
                            <CardDescription className="text-sm mt-1">{area.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section spacing="lg" container={false}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <AssessmentIntro onStart={handleStartAssessment} />
            </div>
          </Section>
        </>
      )}

      {assessmentState === "assessment" && (
        <Section spacing="lg" container={false}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <AssessmentForm onComplete={handleAssessmentComplete} />
          </div>
        </Section>
      )}

      {assessmentState === "results" && (
        <Section spacing="lg" container={false}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <AssessmentResults data={assessmentData} onRestart={handleRestartAssessment} />
          </div>
        </Section>
      )}
    </Layout>
  );
}
