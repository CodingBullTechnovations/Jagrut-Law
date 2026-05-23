import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServerConfig } from "@/lib/supabase/config";
import type { ContactEnquiryInput } from "@/types/contact";
import type { Database, Json } from "@/types/supabase";

type AdminAuditLogInput = {
  adminUserId: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Json;
};

function shouldStoreContactEnquiries(): boolean {
  const config = getSupabaseServerConfig();
  if (config.CONTACT_STORE_ENQUIRIES) {
    return config.CONTACT_STORE_ENQUIRIES === "true";
  }
  return config.STORE_CONTACT_ENQUIRIES === "true";
}

export async function createContactEnquiryRecord(input: ContactEnquiryInput): Promise<string | null> {
  if (!shouldStoreContactEnquiries()) {
    return null;
  }

  const supabase = createSupabaseAdminClient();
  const payload: Database["public"]["Tables"]["contact_enquiries"]["Insert"] = {
    name: input.name,
    phone: input.phone,
    email: input.email,
    location: input.location,
    legal_category: input.legalCategory,
    message: input.message,
    consent: input.consent
  };

  const { data, error } = await supabase.from("contact_enquiries").insert(payload).select("id").single();
  if (error) {
    throw new Error(`Failed to store contact enquiry: ${error.message}`);
  }

  return data.id;
}

export async function createAdminAuditLog(input: AdminAuditLogInput): Promise<void> {
  const supabase = createSupabaseAdminClient();
  const payload: Database["public"]["Tables"]["admin_audit_logs"]["Insert"] = {
    admin_user_id: input.adminUserId,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    metadata: input.metadata ?? {}
  };

  const { error } = await supabase.from("admin_audit_logs").insert(payload);
  if (error) {
    throw new Error(`Failed to write admin audit log: ${error.message}`);
  }
}
