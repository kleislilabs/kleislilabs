"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalCta } from "@/components/CalCta";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar, Target, Database, Users, Shield, RefreshCw } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { EmailCaptureModal } from "./EmailCaptureModal";

interface AssessmentData {
  answers: Record<string, string | string[]>;
  email: string;
  completedAt: string;
  score: number;
}

interface AssessmentResultsProps {
  data: AssessmentData | null;
  onRestart: () => void;
}

interface ReportData {
  score: number;
  level: string;
  email: string;
  name?: string;
  company?: string;
  completedAt: string;
  categoryScores: Record<string, number>;
  recommendations: Array<{
    title: string;
    description: string;
    priority: string;
  }>;
}

const getScoreLevel = (score: number) => {
  if (score >= 8) return { level: "Advanced", badge: "default" as const };
  if (score >= 6) return { level: "Intermediate", badge: "secondary" as const };
  if (score >= 4) return { level: "Developing", badge: "outline" as const };
  return { level: "Beginning", badge: "outline" as const };
};

const getScoreMessage = (score: number) => {
  if (score >= 8) return "Your answers describe strong foundations. Test each area against a real use case before you scale.";
  if (score >= 6) return "Your answers describe a workable base. Pick one area to strengthen before you start a pilot.";
  if (score >= 4) return "Your answers show gaps in some areas. A small, well-scoped pilot can show you which gaps matter most.";
  return "Your answers show early-stage foundations. Start with one clear problem and an inventory of your data.";
};

// General guidance. It is the same for every respondent because the scoring does not
// yet produce per-category results. Do not present it as personalised.
const guidance = [
  {
    icon: Target,
    title: "Define the problem and a measure",
    description: "Write down one business problem you want AI to help with, and the number that would show it improved.",
  },
  {
    icon: Database,
    title: "Check your data",
    description: "List where the data for that problem lives, who owns it and how clean it is, before you choose a model.",
  },
  {
    icon: Users,
    title: "Assign ownership and skills",
    description: "Decide who owns the pilot and what training or outside help they need.",
  },
  {
    icon: Shield,
    title: "Set rules for responsible use",
    description: "Agree what data may go into AI tools and who checks the output. Check whether GDPR covers the data and whether the EU AI Act puts your use case in a regulated risk class.",
  },
];

export function AssessmentResults({ data, onRestart }: AssessmentResultsProps) {
  const score = data?.score || 0;
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [isProcessingReport, setIsProcessingReport] = useState(false);
  const { showToast } = useToast();

  const scoreLevel = getScoreLevel(score);

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadReport = async (reportData: ReportData) => {
    const stamp = new Date().toISOString().split("T")[0];
    try {
      // jsPDF is large. Import it here so it loads only when someone asks for a report.
      const { generatePDFReport } = await import("@/lib/pdf-generator");
      triggerDownload(generatePDFReport(reportData), `AI-Readiness-Summary-${stamp}.pdf`);
      showToast("Summary saved", "Your AI readiness summary has been downloaded", "success");
    } catch (error) {
      console.error("Error generating PDF:", error);
      const { generateHTMLReport } = await import("@/lib/pdf-generator");
      triggerDownload(
        new Blob([generateHTMLReport(reportData)], { type: "text/html" }),
        `AI-Readiness-Summary-${stamp}.html`
      );
      showToast("Summary saved", "Your AI readiness summary has been downloaded as HTML", "success");
    }
  };

  const recommendations = guidance.map(({ title, description }) => ({
    title,
    description,
    priority: "Suggested",
  }));

  return (
    <div className="space-y-8">
      <Card className="border-2">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl sm:text-3xl">Your indicative AI readiness score</CardTitle>
          <CardDescription>
            We weight each answer and scale the total to ten. We do not compare you with other organisations.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-5xl sm:text-7xl font-bold text-primary" aria-label={`Score ${score} out of 10`}>
            {score}/10
          </div>
          <Badge variant={scoreLevel.badge} className="text-base px-4 py-1">
            {scoreLevel.level}
          </Badge>
          <p className="text-muted-foreground max-w-md mx-auto">{getScoreMessage(score)}</p>
        </CardContent>
      </Card>

      <section aria-labelledby="guidance-heading" className="space-y-4">
        <h3 id="guidance-heading" className="text-xl font-bold">
          Four first steps
        </h3>
        <p className="text-sm text-muted-foreground">
          These steps apply at every score. Start with the one that matches your weakest answer.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {guidance.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base mb-1">{item.title}</CardTitle>
                      <CardDescription className="text-sm">{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <CalCta size="lg" className="w-full sm:w-auto">
          <Calendar className="mr-2 h-5 w-5" aria-hidden="true" />
          Book a 30-minute call to discuss your score
        </CalCta>
        <Button
          size="lg"
          variant="outline"
          className="w-full sm:w-auto"
          onClick={() => setShowEmailModal(true)}
          disabled={isProcessingReport}
        >
          <Download className="mr-2 h-5 w-5" aria-hidden="true" />
          {isProcessingReport ? "Preparing…" : "Get your summary"}
        </Button>
        <Button size="lg" variant="ghost" className="w-full sm:w-auto" onClick={onRestart}>
          <RefreshCw className="mr-2 h-5 w-5" aria-hidden="true" />
          Start again
        </Button>
      </div>

      <EmailCaptureModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        score={score}
        level={scoreLevel.level}
        onSubmit={async (email, sendByEmail) => {
          setIsProcessingReport(true);

          const reportData: ReportData = {
            score,
            level: scoreLevel.level,
            email,
            name: (data?.answers?.name as string) || "",
            company: (data?.answers?.company as string) || "",
            completedAt: data?.completedAt || new Date().toISOString(),
            // Empty until the scoring produces real per-category values.
            categoryScores: {},
            recommendations,
          };

          if (sendByEmail) {
            try {
              const response = await fetch("/api/assessment/send-report", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(reportData),
              });

              if (response.ok) {
                showToast("Check your inbox", "Your summary is on its way", "success");
              } else {
                throw new Error("Failed to send email");
              }
            } catch (error) {
              console.error("Error sending report:", error);
              showToast("Downloading your summary", "We could not send the email, so we saved it to your device", "info");
              await downloadReport(reportData);
            }
          } else {
            await downloadReport(reportData);
          }

          setIsProcessingReport(false);
        }}
      />
    </div>
  );
}
