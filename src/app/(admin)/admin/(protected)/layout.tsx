import type { ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminSession } from "@/lib/security/auth";
import { logoutAction } from "@/app/(admin)/admin/actions";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const user = await requireAdminSession();

  return (
    <AdminShell userEmail={user.email} onLogout={logoutAction}>
      {children}
    </AdminShell>
  );
}
