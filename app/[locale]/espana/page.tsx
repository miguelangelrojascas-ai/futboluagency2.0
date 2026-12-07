import type { Metadata } from "next";
import { metadataFor } from "@/lib/pageMeta";
import { LOCALES, type Locale } from "@/lib/routes";
import { spainProgrammeSchema } from "@/lib/schema";
import { SPAIN_FAQ } from "@/data/spainFaq";
import Spain from "@/views/Spain";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  return metadataFor((await params).locale, "spain");
}

export default async function Page({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(spainProgrammeSchema(locale, SPAIN_FAQ[locale] ?? SPAIN_FAQ.en)) }}
      />
      <Spain />
    </>
  );
}
