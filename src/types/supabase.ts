export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          action: string;
          admin_user_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string;
          id: string;
          metadata: Json;
        };
        Insert: {
          action: string;
          admin_user_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type: string;
          id?: string;
          metadata?: Json;
        };
        Update: {
          action?: string;
          admin_user_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string;
          id?: string;
          metadata?: Json;
        };
        Relationships: [];
      };
      associates: {
        Row: {
          created_at: string;
          designation: string;
          detailed_bio: string;
          display_email: string | null;
          display_phone: string | null;
          full_name: string;
          id: string;
          is_published: boolean;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          photo_alt_text: string;
          practice_focus: string[];
          profile_photo: string;
          qualifications: string | null;
          seo_description: string | null;
          seo_title: string | null;
          short_description: string;
          show_contact_details: boolean;
          slug: string;
          sort_order: number;
          updated_at: string;
          experience_summary: string | null;
        };
        Insert: {
          created_at?: string;
          designation: string;
          detailed_bio: string;
          display_email?: string | null;
          display_phone?: string | null;
          full_name: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          photo_alt_text: string;
          practice_focus?: string[];
          profile_photo: string;
          qualifications?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          short_description: string;
          show_contact_details?: boolean;
          slug: string;
          sort_order?: number;
          updated_at?: string;
          experience_summary?: string | null;
        };
        Update: {
          created_at?: string;
          designation?: string;
          detailed_bio?: string;
          display_email?: string | null;
          display_phone?: string | null;
          full_name?: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          photo_alt_text?: string;
          practice_focus?: string[];
          profile_photo?: string;
          qualifications?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          short_description?: string;
          show_contact_details?: boolean;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
          experience_summary?: string | null;
        };
        Relationships: [];
      };
      blog_categories: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          is_published: boolean;
          name: string;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_published?: boolean;
          name: string;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          is_published?: boolean;
          name?: string;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          category_id: string | null;
          content: string;
          cover_image: string | null;
          cover_image_alt: string | null;
          created_at: string;
          excerpt: string | null;
          id: string;
          is_published: boolean;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          published_at: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          category_id?: string | null;
          content?: string;
          cover_image?: string | null;
          cover_image_alt?: string | null;
          created_at?: string;
          excerpt?: string | null;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          sort_order?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string | null;
          content?: string;
          cover_image?: string | null;
          cover_image_alt?: string | null;
          created_at?: string;
          excerpt?: string | null;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          published_at?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          sort_order?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "blog_posts_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "blog_categories";
            referencedColumns: ["id"];
          }
        ];
      };
      contact_enquiries: {
        Row: {
          consent: boolean;
          created_at: string;
          email: string;
          id: string;
          legal_category: string;
          location: string;
          message: string;
          name: string;
          phone: string;
          status: Database["public"]["Enums"]["enquiry_status"];
          updated_at: string;
        };
        Insert: {
          consent: boolean;
          created_at?: string;
          email: string;
          id?: string;
          legal_category: string;
          location: string;
          message: string;
          name: string;
          phone: string;
          status?: Database["public"]["Enums"]["enquiry_status"];
          updated_at?: string;
        };
        Update: {
          consent?: boolean;
          created_at?: string;
          email?: string;
          id?: string;
          legal_category?: string;
          location?: string;
          message?: string;
          name?: string;
          phone?: string;
          status?: Database["public"]["Enums"]["enquiry_status"];
          updated_at?: string;
        };
        Relationships: [];
      };
      faqs: {
        Row: {
          answer: string;
          created_at: string;
          id: string;
          is_published: boolean;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          question: string;
          seo_description: string | null;
          seo_title: string | null;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          answer: string;
          created_at?: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          question: string;
          seo_description?: string | null;
          seo_title?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          answer?: string;
          created_at?: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          question?: string;
          seo_description?: string | null;
          seo_title?: string | null;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      homepage_sections: {
        Row: {
          body: string | null;
          created_at: string;
          cta_href: string | null;
          cta_label: string | null;
          id: string;
          is_published: boolean;
          media_alt: string | null;
          media_url: string | null;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          section_key: string;
          seo_description: string | null;
          seo_title: string | null;
          sort_order: number;
          subtitle: string | null;
          title: string | null;
          updated_at: string;
        };
        Insert: {
          body?: string | null;
          created_at?: string;
          cta_href?: string | null;
          cta_label?: string | null;
          id?: string;
          is_published?: boolean;
          media_alt?: string | null;
          media_url?: string | null;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          section_key: string;
          seo_description?: string | null;
          seo_title?: string | null;
          sort_order?: number;
          subtitle?: string | null;
          title?: string | null;
          updated_at?: string;
        };
        Update: {
          body?: string | null;
          created_at?: string;
          cta_href?: string | null;
          cta_label?: string | null;
          id?: string;
          is_published?: boolean;
          media_alt?: string | null;
          media_url?: string | null;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          section_key?: string;
          seo_description?: string | null;
          seo_title?: string | null;
          sort_order?: number;
          subtitle?: string | null;
          title?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      homepage_media_items: {
        Row: {
          alt_text: string;
          caption: string | null;
          created_at: string;
          id: string;
          image_url: string;
          is_published: boolean;
          section_key: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          alt_text: string;
          caption?: string | null;
          created_at?: string;
          id?: string;
          image_url: string;
          is_published?: boolean;
          section_key: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          alt_text?: string;
          caption?: string | null;
          created_at?: string;
          id?: string;
          image_url?: string;
          is_published?: boolean;
          section_key?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      media_assets: {
        Row: {
          alt_text: string | null;
          created_at: string;
          file_path: string;
          file_size_bytes: number;
          height: number | null;
          id: string;
          is_published: boolean;
          mime_type: string;
          public_url: string | null;
          sort_order: number;
          title: string;
          updated_at: string;
          width: number | null;
        };
        Insert: {
          alt_text?: string | null;
          created_at?: string;
          file_path: string;
          file_size_bytes: number;
          height?: number | null;
          id?: string;
          is_published?: boolean;
          mime_type: string;
          public_url?: string | null;
          sort_order?: number;
          title: string;
          updated_at?: string;
          width?: number | null;
        };
        Update: {
          alt_text?: string | null;
          created_at?: string;
          file_path?: string;
          file_size_bytes?: number;
          height?: number | null;
          id?: string;
          is_published?: boolean;
          mime_type?: string;
          public_url?: string | null;
          sort_order?: number;
          title?: string;
          updated_at?: string;
          width?: number | null;
        };
        Relationships: [];
      };
      practice_areas: {
        Row: {
          content: string | null;
          created_at: string;
          featured_image: string | null;
          featured_image_alt: string | null;
          id: string;
          is_published: boolean;
          name: string;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          summary: string | null;
          updated_at: string;
        };
        Insert: {
          content?: string | null;
          created_at?: string;
          featured_image?: string | null;
          featured_image_alt?: string | null;
          id?: string;
          is_published?: boolean;
          name: string;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          sort_order?: number;
          summary?: string | null;
          updated_at?: string;
        };
        Update: {
          content?: string | null;
          created_at?: string;
          featured_image?: string | null;
          featured_image_alt?: string | null;
          id?: string;
          is_published?: boolean;
          name?: string;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          sort_order?: number;
          summary?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      service_pages: {
        Row: {
          content: string | null;
          created_at: string;
          excerpt: string | null;
          hero_image: string | null;
          hero_image_alt: string | null;
          id: string;
          is_published: boolean;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          practice_area_id: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          content?: string | null;
          created_at?: string;
          excerpt?: string | null;
          hero_image?: string | null;
          hero_image_alt?: string | null;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          practice_area_id?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          sort_order?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          content?: string | null;
          created_at?: string;
          excerpt?: string | null;
          hero_image?: string | null;
          hero_image_alt?: string | null;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          practice_area_id?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          sort_order?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "service_pages_practice_area_id_fkey";
            columns: ["practice_area_id"];
            isOneToOne: false;
            referencedRelation: "practice_areas";
            referencedColumns: ["id"];
          }
        ];
      };
      site_settings: {
        Row: {
          canonical_base_url: string | null;
          created_at: string;
          default_og_image: string | null;
          default_og_image_alt: string | null;
          default_seo_description: string | null;
          default_seo_title: string | null;
          footer_text: string | null;
          id: string;
          is_published: boolean;
          office_address: string | null;
          primary_email: string | null;
          primary_phone: string | null;
          site_name: string;
          social_links: Json;
          updated_at: string;
        };
        Insert: {
          canonical_base_url?: string | null;
          created_at?: string;
          default_og_image?: string | null;
          default_og_image_alt?: string | null;
          default_seo_description?: string | null;
          default_seo_title?: string | null;
          footer_text?: string | null;
          id?: string;
          is_published?: boolean;
          office_address?: string | null;
          primary_email?: string | null;
          primary_phone?: string | null;
          site_name: string;
          social_links?: Json;
          updated_at?: string;
        };
        Update: {
          canonical_base_url?: string | null;
          created_at?: string;
          default_og_image?: string | null;
          default_og_image_alt?: string | null;
          default_seo_description?: string | null;
          default_seo_title?: string | null;
          footer_text?: string | null;
          id?: string;
          is_published?: boolean;
          office_address?: string | null;
          primary_email?: string | null;
          primary_phone?: string | null;
          site_name?: string;
          social_links?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      team_profiles: {
        Row: {
          bio: string | null;
          created_at: string;
          designation: string | null;
          full_name: string;
          id: string;
          is_published: boolean;
          og_description: string | null;
          og_image: string | null;
          og_image_alt: string | null;
          og_title: string | null;
          photo_alt: string | null;
          photo_url: string | null;
          seo_description: string | null;
          seo_title: string | null;
          slug: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          bio?: string | null;
          created_at?: string;
          designation?: string | null;
          full_name: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          photo_alt?: string | null;
          photo_url?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          bio?: string | null;
          created_at?: string;
          designation?: string | null;
          full_name?: string;
          id?: string;
          is_published?: boolean;
          og_description?: string | null;
          og_image?: string | null;
          og_image_alt?: string | null;
          og_title?: string | null;
          photo_alt?: string | null;
          photo_url?: string | null;
          seo_description?: string | null;
          seo_title?: string | null;
          slug?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          client_name: string | null;
          created_at: string;
          designation: string | null;
          id: string;
          is_published: boolean;
          location: string | null;
          quote: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          client_name?: string | null;
          created_at?: string;
          designation?: string | null;
          id?: string;
          is_published?: boolean;
          location?: string | null;
          quote: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          client_name?: string | null;
          created_at?: string;
          designation?: string | null;
          id?: string;
          is_published?: boolean;
          location?: string | null;
          quote?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      enquiry_status: "new" | "in_review" | "closed";
    };
    CompositeTypes: Record<string, never>;
  };
};

type PublicSchema = Database["public"];

export type Tables<
  TableName extends keyof PublicSchema["Tables"]
> = PublicSchema["Tables"][TableName]["Row"];

export type TableInsert<
  TableName extends keyof PublicSchema["Tables"]
> = PublicSchema["Tables"][TableName]["Insert"];

export type TableUpdate<
  TableName extends keyof PublicSchema["Tables"]
> = PublicSchema["Tables"][TableName]["Update"];
