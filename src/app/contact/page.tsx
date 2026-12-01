'use client';

import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Container } from "@/components/ui/container";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalCta } from "@/components/CalCta";
import { blogConfig } from "@/lib/config";
import { Mail, Calendar, MessageSquare, Globe, ArrowRight } from "lucide-react";

// Email templates for different enquiry types
const emailTemplates = {
  project: {
    subject: "AI project enquiry - [Your Company Name]",
    body: `Hi KleisliLabs Team,

I'm [Your Name] from [Company Name], and we're looking to implement AI to [specific goal/challenge].

Current situation:
- Industry: [Your Industry]
- Company size: [Number of employees]
- Main challenge: [What problem are you trying to solve?]
- Timeline: [When do you need this implemented?]
- Budget range: [Optional but helpful]

I would like to discuss how you could help us reach [specific outcome].

Best regards,
[Your Name]
[Your Title]
[Phone Number]`
  },
  partnership: {
    subject: "Partnership Opportunity with [Your Company]",
    body: `Hello KleisliLabs,

I represent [Company Name] and I would like to explore working together.

Partnership proposal:
- Type: [Strategic/Technical/Channel partnership]
- Mutual benefit: [How we can help each other]
- Target market: [Shared customer base]

Please let me know a suitable time to talk.

Best,
[Your Name]
[LinkedIn Profile]`
  }
};

// Targets, not guarantees. Keep them in line with what the team can actually meet.
const responseData = [
  { channel: "Discovery call", time: "Book a slot that suits you", icon: Calendar },
  { channel: "Email", time: "We aim to reply within one working day", icon: Mail },
];

export default function ContactPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<keyof typeof emailTemplates>("project");

  const getEmailLink = () => {
    const template = emailTemplates[selectedTemplate];
    const subject = encodeURIComponent(template.subject);
    const body = encodeURIComponent(template.body);
    return `mailto:${blogConfig.social.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Layout>
      <Container className="py-6 sm:py-8 max-w-6xl">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Contact us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Tell us about the problem you want to solve. We will reply with questions or a suggested next step.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 border-primary/20">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">Book a call</h2>
                  <p className="text-muted-foreground">
                    A 30-minute discovery call to talk through your project.
                  </p>
                </div>
                <CalCta size="lg" className="w-full">
                  Book a 30-minute call
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </CalCta>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Prefer email?</h2>
                  <p className="text-muted-foreground">
                    Choose an enquiry type to open an email with a short template.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2" role="group" aria-label="Enquiry type">
                  {(Object.keys(emailTemplates) as Array<keyof typeof emailTemplates>).map((key) => (
                    <Button
                      key={key}
                      variant={selectedTemplate === key ? "default" : "outline"}
                      size="sm"
                      aria-pressed={selectedTemplate === key}
                      onClick={() => setSelectedTemplate(key)}
                      className="capitalize"
                    >
                      {key === "project" && <MessageSquare className="h-4 w-4 mr-2" aria-hidden="true" />}
                      {key === "partnership" && <Globe className="h-4 w-4 mr-2" aria-hidden="true" />}
                      {key} enquiry
                    </Button>
                  ))}
                </div>

                <div className="space-y-4">
                  <Button size="lg" className="w-full" asChild>
                    <a href={getEmailLink()}>
                      <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
                      Write an email from a template
                    </a>
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    Or write to{" "}
                    <a
                      href={`mailto:${blogConfig.social.email}`}
                      className="text-primary underline underline-offset-4 font-medium"
                    >
                      {blogConfig.social.email}
                    </a>
                  </p>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-3 text-sm">What to expect</h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {responseData.map((item) => (
                      <li key={item.channel} className="flex items-start gap-2 text-sm">
                        <item.icon className="h-4 w-4 mt-0.5 text-muted-foreground" aria-hidden="true" />
                        <span>
                          <span className="font-medium">{item.channel}:</span>{" "}
                          <span className="text-muted-foreground">{item.time}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Layout>
  );
}
