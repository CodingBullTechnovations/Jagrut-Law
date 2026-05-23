export type PublishableContent = {
  id: string;
  title: string;
  slug?: string;
  is_published: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  og_image?: string | null;
  created_at: string;
  updated_at: string;
};
