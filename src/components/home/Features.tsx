import { Bot, Lightbulb, Target } from "lucide-react";
import { IconCard } from "@/components/ui/IconCard";

const featuresData = [
  {
    icon: Bot,
    title: "Custom AI development",
    description: "We build machine learning models, LLM applications and automation for one defined process. You see a working demonstration at the end of each iteration.",
  },
  {
    icon: Lightbulb,
    title: "AI strategy consulting",
    description: "We look at one use case, the data behind it and the risks. You get a written view on whether a pilot makes sense and what it would take.",
  },
  {
    icon: Target,
    title: "Integration and support",
    description: "We connect the system to the tools you already run, set up monitoring and name an owner. We support it after launch.",
  },
];

export interface FeaturesProps {
  title?: string;
  description?: string;
  className?: string;
}

export function Features({
  title = "What we do",
  description = "You can start with a feasibility check and decide later whether to build.",
  className,
}: FeaturesProps) {
  return (
    <div className={className}>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-4">{title}</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        {featuresData.map((feature, index) => (
          <IconCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </div>
  );
}
