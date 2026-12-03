import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostBody } from "@/components/BlogPostBody";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { formatBlogDate, getBlogPost, getBlogPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: "Blog | Didact Capital" };
  return {
    title: `${post.title} | Didact Capital`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main id="main" className="bg-sand-50">
        <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold text-gold-600">
            <a href="/blog" className="underline decoration-gold-500/70 underline-offset-4 hover:text-navy-800">
              Blog
            </a>
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm font-semibold text-mute">
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          </p>
          <p className="mt-4 text-lg leading-relaxed text-navy-900">{post.excerpt}</p>
          <BlogPostBody blocks={post.blocks} />
        </article>
      </main>
      <Footer />
    </>
  );
}
