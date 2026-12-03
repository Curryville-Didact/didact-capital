import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { formatBlogDate, getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Didact Capital",
  description: "Working capital insights for contractors and trucking business owners.",
};

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <>
      <Header />
      <main id="main" className="bg-sand-50">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">Blog</h1>
          <p className="mt-3 text-base leading-relaxed text-ink">
            Working capital insights for contractors and trucking business owners.
          </p>
          {posts.length === 0 ? (
            <p className="mt-10 text-base leading-relaxed text-mute">Posts coming soon.</p>
          ) : (
            <ul className="mt-10 divide-y divide-sand-200 border-y border-sand-200">
              {posts.map((post) => (
                <li key={post.slug} className="py-6">
                  <p className="text-sm font-semibold text-gold-600">
                    <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900">
                    <a
                      href={`/blog/${post.slug}`}
                      className="underline decoration-gold-500/70 underline-offset-4 hover:text-navy-800"
                    >
                      {post.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-ink">{post.excerpt}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
