import { notFound } from "next/navigation";
import { AssociateDetailTemplate } from "@/components/public/associate-detail-template";
import { PageHeader } from "@/components/public/page-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildPersonSchema } from "@/lib/seo/schema";
import { getPublishedAssociateBySlug } from "@/lib/supabase/public-content";
import { isValidSlug } from "@/lib/validations/slug";
import type { Tables } from "@/types/supabase";

type AssociateDetailPageProps = {
  params: Promise<{ slug: string }>;
};

async function loadAssociate(slug: string): Promise<Tables<"associates"> | null> {
  try {
    return await getPublishedAssociateBySlug(slug);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: AssociateDetailPageProps) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    return buildMetadata({
      title: "Associate Not Found | Jagrut Law Firm",
      canonicalPath: "/associates",
      noIndex: true,
    });
  }

  const associate = await loadAssociate(slug);

  if (!associate) {
    return buildMetadata({
      title: "Associate Not Found | Jagrut Law Firm",
      canonicalPath: "/associates",
      noIndex: true,
    });
  }

  return buildMetadata({
    title: associate.seo_title ?? `${associate.full_name} | Jagrut Law Firm`,
    description: associate.seo_description ?? associate.short_description,
    canonicalPath: `/associates/${associate.slug}`,
    ogTitle: associate.og_title ?? associate.seo_title ?? `${associate.full_name} | Jagrut Law Firm`,
    ogDescription: associate.og_description ?? associate.seo_description ?? associate.short_description,
    ogImage: associate.og_image ?? associate.profile_photo,
    ogImageAlt: associate.og_image_alt ?? associate.photo_alt_text,
  });
}

export default async function AssociateDetailPage({ params }: AssociateDetailPageProps) {
  const { slug } = await params;

  if (!isValidSlug(slug)) {
    notFound();
  }

  const associate = await loadAssociate(slug);

  if (!associate) {
    notFound();
  }

  return (
    <>
      <JsonLd data={[
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Associates", path: "/associates" },
          { name: associate.full_name, path: `/associates/${associate.slug}` },
        ]),
        buildPersonSchema({
          name: associate.full_name,
          description: associate.short_description,
          jobTitle: associate.designation,
          image: associate.profile_photo,
          path: `/associates/${associate.slug}`,
        }),
      ]} />
      <PageHeader title={associate.full_name} subtitle={associate.designation} />
      <AssociateDetailTemplate associate={associate} />
    </>
  );
}
