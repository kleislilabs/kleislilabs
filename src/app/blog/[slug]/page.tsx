import { notFound } from "next/navigation";
import { getAllPostsMetadata, getPostData, getPostMetadata, getAdjacentPosts } from "@/lib/posts";
import Link from "next/link";
import { CalCta } from "@/components/CalCta";
import { Button } from "@/components/ui/button";
import { generatePostMetadata, generatePostStructuredData, generateBreadcrumbStructuredData } from "@/lib/seo";
import { Layout } from "@/components/layout/Layout";
import { Container } from "@/components/ui/container";
import { PostHeader } from "@/components/blog/PostHeader";
import { PostContentWithEnhancements } from "@/components/blog/PostContent";
import { PostNavigation } from "@/components/blog/PostNavigation";
import { Metadata } from "next";
import { assertValidSlug } from "@/types/contracts";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPostsMetadata();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  // Validate slug at API boundary
  try {
    assertValidSlug(slug);
    const post = await getPostData(slug);
    return generatePostMetadata(post);
  } catch {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  // Validate slug at API boundary
  try {
    assertValidSlug(slug);
  } catch {
    notFound();
  }
  
  let post;
  try {
    post = await getPostData(slug);
  } catch {
    notFound();
  }

  const { previousPost, nextPost } = getAdjacentPosts(slug);
  const structuredData = generatePostStructuredData(post);
  const breadcrumbData = generateBreadcrumbStructuredData(getPostMetadata(slug));
  
  return (
    <Layout>
      <Container className="py-6 sm:py-8">
        <article className="max-w-4xl mx-auto">
          <PostHeader post={post} />
          
          <div className="mt-6 sm:mt-8">
            <PostContentWithEnhancements content={post.content} slug={slug} />
          </div>
          
          <aside className="mt-12 rounded-lg border bg-muted/30 p-6 sm:p-8 text-center" aria-labelledby="post-cta-heading">
            <h2 id="post-cta-heading" className="text-xl sm:text-2xl font-semibold tracking-tight mb-2">
              Talk through your own project
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Book a 30-minute call, or take the four-minute readiness check to see where to start.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <CalCta size="lg">Book a 30-minute call</CalCta>
              <Button size="lg" variant="outline" asChild>
                <Link href="/ai-readiness">Take the AI readiness check</Link>
              </Button>
            </div>
          </aside>

          <PostNavigation 
            previousPost={previousPost} 
            nextPost={nextPost} 
          />
        </article>
      </Container>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />
    </Layout>
  );
}
