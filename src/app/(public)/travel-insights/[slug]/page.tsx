import { absoluteUrl, serializeJsonLd } from "@/lib/json-ld";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getSiteSettings } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://kiwiglobetours.co.nz";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post" };
  const url = `${SITE_URL}/travel-insights/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url,
      publishedTime: new Date(post.date).toISOString(),
      images: post.coverImage ? [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, s] = await Promise.all([getPost(slug), getSiteSettings()]);
  if (!post) notFound();

  const pageUrl = `${SITE_URL}/travel-insights/${post.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": pageUrl,
    headline: post.title,
    description: post.excerpt,
    url: pageUrl,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    image: absoluteUrl(SITE_URL, post.coverImage) ?? `${SITE_URL}/images/brand/Hero-Ocean-Alps.jpg`,
    author: { "@type": "Person", name: `${s.name} Editorial`, url: `${SITE_URL}/about` },
    publisher: {
      "@type": "Organization",
      name: s.name,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    articleBody: post.body.join(" "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleLd) }} />
      <article className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
        <Link href="/travel-insights" className="text-xs font-bold uppercase tracking-wider text-[var(--secondary)] hover:text-[var(--accent)]">
          ← All travel guides
        </Link>
        <time className="mt-6 block font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg-muted)]">
          {new Date(post.date).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric" })}
        </time>
        <h1 className="h-xl mt-2 text-[var(--fg)]">
          {post.title}
        </h1>
        {post.coverImage && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}
        <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)] p-6 sm:flex-row sm:items-end sm:p-8">
          <div>
            <h2 className="h-m text-[var(--fg)]">Plan New Zealand with {s.name}</h2>
            <p className="mt-2 max-w-md text-sm text-[var(--fg-muted)]">
              Book scheduled day tours online or ask our team to tailor a custom North &amp; South Island itinerary.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/tours" className="anz-btn anz-btn-solid">
              Browse day tours
            </Link>
            <Link href="/private-tours" className="anz-btn anz-btn-ghost">
              Plan a custom trip
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
