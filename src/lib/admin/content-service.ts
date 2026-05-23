import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createAdminAuditLog } from "@/lib/supabase/admin-safe";
import type { Database, Json, TableInsert, TableUpdate, Tables } from "@/types/supabase";

type ManagedTable =
  | "site_settings"
  | "homepage_sections"
  | "homepage_media_items"
  | "associates"
  | "practice_areas"
  | "service_pages"
  | "blog_categories"
  | "blog_posts"
  | "faqs"
  | "testimonials"
  | "team_profiles"
  | "media_assets";

type AdminMutationInput = {
  adminUserId: string;
  table: ManagedTable;
  entityId?: string | null;
  action: "create" | "update" | "delete";
  metadata?: Json;
};

type DashboardMetric = {
  key: string;
  label: string;
  total: number;
  published: number;
};

async function writeAuditLog(input: AdminMutationInput) {
  await createAdminAuditLog({
    adminUserId: input.adminUserId,
    action: input.action,
    entityType: input.table,
    entityId: input.entityId ?? null,
    metadata: input.metadata ?? {},
  });
}

function rowOrderQuery<T extends ManagedTable>(table: T) {
  const supabase = createSupabaseAdminClient();
  const query = supabase.from(table).select("*");
  if (table === "site_settings") return query.order("updated_at", { ascending: false });
  return query.order("sort_order", { ascending: true }).order("created_at", { ascending: true });
}

async function countTable(table: ManagedTable, published = false): Promise<number> {
  const supabase = createSupabaseAdminClient();
  let query = supabase.from(table).select("id", { count: "exact", head: true });
  if (published) {
    query = query.eq("is_published", true);
  }
  const { count, error } = await query;
  if (error) {
    throw new Error(`Failed to count ${table}: ${error.message}`);
  }
  return count ?? 0;
}

export async function getDashboardMetrics(): Promise<DashboardMetric[]> {
  const metricsMap: Array<{ key: ManagedTable; label: string }> = [
    { key: "site_settings", label: "Site Settings" },
    { key: "homepage_sections", label: "Homepage Sections" },
    { key: "homepage_media_items", label: "Homepage Media" },
    { key: "associates", label: "Associates" },
    { key: "practice_areas", label: "Practice Areas" },
    { key: "service_pages", label: "Service Pages" },
    { key: "blog_categories", label: "Blog Categories" },
    { key: "blog_posts", label: "Blog Posts" },
    { key: "faqs", label: "FAQs" },
    { key: "testimonials", label: "Testimonials" },
    { key: "team_profiles", label: "Team Profiles" },
    { key: "media_assets", label: "Media Assets" },
  ];

  const metrics = await Promise.all(
    metricsMap.map(async (entry) => ({
      key: entry.key,
      label: entry.label,
      total: await countTable(entry.key, false),
      published: await countTable(entry.key, true),
    })),
  );

  return metrics;
}

export async function listSiteSettings() {
  const { data, error } = await rowOrderQuery("site_settings");
  if (error) throw new Error(`Failed to fetch site settings: ${error.message}`);
  return (data ?? []) as Tables<"site_settings">[];
}

export async function listHomepageSections() {
  const { data, error } = await rowOrderQuery("homepage_sections");
  if (error) throw new Error(`Failed to fetch homepage sections: ${error.message}`);
  return (data ?? []) as Tables<"homepage_sections">[];
}

export async function listHomepageMediaItems() {
  const { data, error } = await rowOrderQuery("homepage_media_items");
  if (error) throw new Error(`Failed to fetch homepage media items: ${error.message}`);
  return (data ?? []) as Tables<"homepage_media_items">[];
}

export async function listAssociates() {
  const { data, error } = await rowOrderQuery("associates");
  if (error) throw new Error(`Failed to fetch associates: ${error.message}`);
  return (data ?? []) as Tables<"associates">[];
}

export async function listPracticeAreas() {
  const { data, error } = await rowOrderQuery("practice_areas");
  if (error) throw new Error(`Failed to fetch practice areas: ${error.message}`);
  return (data ?? []) as Tables<"practice_areas">[];
}

export async function listServicePages() {
  const { data, error } = await rowOrderQuery("service_pages");
  if (error) throw new Error(`Failed to fetch service pages: ${error.message}`);
  return (data ?? []) as Tables<"service_pages">[];
}

export async function listBlogCategories() {
  const { data, error } = await rowOrderQuery("blog_categories");
  if (error) throw new Error(`Failed to fetch blog categories: ${error.message}`);
  return (data ?? []) as Tables<"blog_categories">[];
}

export async function listBlogPosts() {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) throw new Error(`Failed to fetch blog posts: ${error.message}`);
  return (data ?? []) as Tables<"blog_posts">[];
}

export async function listFaqs() {
  const { data, error } = await rowOrderQuery("faqs");
  if (error) throw new Error(`Failed to fetch FAQs: ${error.message}`);
  return (data ?? []) as Tables<"faqs">[];
}

export async function listTestimonials() {
  const { data, error } = await rowOrderQuery("testimonials");
  if (error) throw new Error(`Failed to fetch testimonials: ${error.message}`);
  return (data ?? []) as Tables<"testimonials">[];
}

export async function listTeamProfiles() {
  const { data, error } = await rowOrderQuery("team_profiles");
  if (error) throw new Error(`Failed to fetch team profiles: ${error.message}`);
  return (data ?? []) as Tables<"team_profiles">[];
}

export async function listMediaAssets() {
  const { data, error } = await rowOrderQuery("media_assets");
  if (error) throw new Error(`Failed to fetch media assets: ${error.message}`);
  return (data ?? []) as Tables<"media_assets">[];
}

export async function createRecord<T extends ManagedTable>(
  table: T,
  payload: TableInsert<T>,
  adminUserId: string,
) {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await (supabase.from(table) as any).insert(payload).select("id").single();
  if (error) {
    throw new Error(`Failed to create ${table}: ${error.message}`);
  }

  await writeAuditLog({
    adminUserId,
    table,
    action: "create",
    entityId: data.id as string,
  });
}

export async function updateRecord<T extends ManagedTable>(
  table: T,
  id: string,
  payload: TableUpdate<T>,
  adminUserId: string,
) {
  const supabase = createSupabaseAdminClient();
  const { error } = await (supabase.from(table) as any).update(payload).eq("id", id);
  if (error) {
    throw new Error(`Failed to update ${table}: ${error.message}`);
  }

  await writeAuditLog({
    adminUserId,
    table,
    action: "update",
    entityId: id,
  });
}

export async function deleteRecord(table: ManagedTable, id: string, adminUserId: string) {
  const supabase = createSupabaseAdminClient();
  const { error } = await (supabase.from(table) as any).delete().eq("id", id);
  if (error) {
    throw new Error(`Failed to delete from ${table}: ${error.message}`);
  }

  await writeAuditLog({
    adminUserId,
    table,
    action: "delete",
    entityId: id,
  });
}

export function parseJsonObject(input: string | null): Database["public"]["Tables"]["site_settings"]["Insert"]["social_links"] {
  if (!input || input.trim().length === 0) {
    return {};
  }

  const parsed = JSON.parse(input);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Social links must be a JSON object.");
  }

  return parsed as Database["public"]["Tables"]["site_settings"]["Insert"]["social_links"];
}
