import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostsMetadata } from "@/lib/posts";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CalCta } from "@/components/CalCta";
import { PostCard } from "@/components/blog/PostCard";
import { Logo } from "@/components/ui/logo";
import { Section } from "@/components/ui/Section";
import { Features } from "@/components/home/Features";
import { CtaSection } from "@/components/ui/CtaSection";
import { ArrowRight, Target, Brain } from "lucide-react";

const homeTitle = "AI development and AI strategy consulting";
const homeDescription =
  "We build AI applications and help startups and mid-sized firms decide where AI is worth using. Try the free readiness check or book a 30-minute call.";

export const metadata: Metadata = {
  title: { absolute: `${homeTitle} | KleisliLabs` },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: `${homeTitle} | KleisliLabs`, description: homeDescription, url: "/", type: "website" },
};

export default function Home() {
  const posts = getAllPostsMetadata();
  const featuredPosts = posts.slice(0, 3); // Show latest 3 posts

  return (
    <Layout>
      {/* Hero Section */}
      <Section spacing="lg" className="text-center" container={false}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex justify-center mb-6">
              <Logo variant="full" size="lg" />
            </div>
            
            <div className="space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center text-primary">
                AI development and strategy consulting for startups and mid-sized firms
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-center">
                We help you choose one process where AI can help and test it on your own data. If the pilot meets the measure we agreed, we build it into the systems you already run.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <CalCta 
                size="lg" 
                className="text-lg px-8 py-3 w-full sm:w-auto"
              >
                <Brain className="mr-2 h-5 w-5" />
                Book a 30-minute call
              </CalCta>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 w-full sm:w-auto" asChild>
                <Link href="/ai-readiness">
                  <Target className="mr-2 h-5 w-5" />
                  Take the 4-minute AI readiness check
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section spacing="xl" container={false}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Features />
        </div>
      </Section>

      {/* Featured Posts Section - Consider lazy loading if below fold */}
      {featuredPosts.length > 0 && (
        <Section spacing="lg" background="muted" container={false}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  How we think about AI projects
                </h2>
                <p className="text-muted-foreground mt-2 text-lg">
                  Articles on building AI products, with sources cited
                </p>
              </div>
              <Button variant="outline" size="lg" asChild>
                <Link href="/blog">
                  <span>All articles</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* CTA Section */}
      <Section spacing="lg" container={false}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <CtaSection
            variant="primary"
            size="lg"
            title="Talk to us about your AI project"
            description="Book a 30-minute call to discuss the problem you want to solve and what a first step could look like."
            actions={
              <>
                <CalCta size="lg">
                  Book a 30-minute call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </CalCta>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/about#how-we-work">
                    See how we work
                  </Link>
                </Button>
              </>
            }
          />
        </div>
      </Section>
    </Layout>
  );
}
