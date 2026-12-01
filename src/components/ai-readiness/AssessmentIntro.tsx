"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ListChecks, FileText, Users, ChevronRight } from "lucide-react";

interface AssessmentIntroProps {
  onStart: () => void;
}

// The tool is a short self-assessment. Keep this copy in line with what the scoring
// can support: ten questions, a total score, general guidance. No benchmarks and no
// per-category scores exist yet, so none are promised here.
const benefits = [
  {
    icon: ListChecks,
    title: "Ten questions",
    description: "Cover business strategy, data and infrastructure, skills and culture, and implementation readiness.",
  },
  {
    icon: FileText,
    title: "Indicative score",
    description: "You get a total score and general guidance on where to look first.",
  },
  {
    icon: Users,
    title: "Optional follow-up",
    description: "If you want to talk the result through, you can book a 30-minute call.",
  },
];

export function AssessmentIntro({ onStart }: AssessmentIntroProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          What this assessment covers
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          It is a self-assessment. The result reflects your own answers and gives you a starting
          point for a conversation, not an audit.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-3">
        {benefits.map((benefit) => (
          <li key={benefit.title}>
            <Card className="h-full text-center">
              <CardHeader className="pb-3">
                <div className="mx-auto mb-3 w-12 h-12 rounded-xl flex items-center justify-center bg-primary/10">
                  <benefit.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-lg">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">{benefit.description}</CardDescription>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-lg">About four minutes</p>
                <p className="text-sm text-muted-foreground">10 questions, one at a time</p>
              </div>
            </div>
            <Button onClick={() => onStart()} size="lg">
              Start the assessment
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
