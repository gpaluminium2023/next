import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { materialGuides } from "@/lib/roofing-material-guides";
import { siteIdentity } from "@/lib/site-identity";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => materialGuides.map(({ slug }) => ({ slug }));

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  return materialGuides.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await getGuide(params);
  return { title: guide.title, description: guide.answer, alternates: { canonical: `/resources/${guide.slug}` } };
}

export default async function MaterialQuotePage({ params }: Props) {
  const guide = await getGuide(params);
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:py-16">
      <header className="space-y-4">
        <Link href="/resources" className="text-sm text-accent underline">Roofing resources</Link>
        <h1 className="font-heading text-3xl font-bold sm:text-4xl">{guide.title}</h1>
        <p className="text-lg">{guide.answer}</p>
      </header>
      <section>
        <h2 className="font-heading text-2xl font-bold">Price reference for a Lagos quote</h2>
        <table className="my-4 w-full text-left">
          <caption className="pb-3 text-left text-sm text-muted-foreground">
            GPA price list shared on {guide.sourceDate}. Confirm today’s rate and delivery with the team.
          </caption>
          <thead><tr className="border-b"><th scope="col" className="py-2">Sheet specification</th><th scope="col">Price {guide.unit}</th></tr></thead>
          <tbody>{guide.rates.map(([specification, price]) => (
            <tr key={specification} className="border-b"><th scope="row" className="py-2 font-normal">{specification}</th><td>{price}</td></tr>
          ))}</tbody>
        </table>
        <p>{guide.note}</p>
      </section>
      <section className="space-y-4 rounded-sm border bg-card p-5">
        <h2 className="font-heading text-xl font-bold">Get a quote</h2>
        <p>{guide.enquiry}</p>
        <a className="inline-block rounded-sm bg-primary px-4 py-3 font-semibold text-primary-foreground"
          href={`${siteIdentity.whatsappUrl}?text=${encodeURIComponent(guide.enquiry)}`}>Send this enquiry on WhatsApp</a>
      </section>
      <nav aria-label="Related buying advice" className="flex flex-col items-start gap-3 text-accent underline">
        <Link href={`/articles/${guide.articleSlug}`}>{guide.name} product overview</Link>
        <Link href={`/videos/${guide.videoId}`}>{guide.videoLabel}</Link>
        <Link href={`/blog/${guide.guideSlug}`}>{guide.guideLabel}</Link>
        <Link href="/delivery">Pickup and delivery from Lagos</Link>
      </nav>
    </article>
  );
}
