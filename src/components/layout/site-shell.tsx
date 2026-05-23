import type { ReactNode } from "react";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";

type SiteShellProps = {
  children: ReactNode;
};

/**
 * Public-facing site shell with navbar and footer.
 * Only used in the (public) route group layout.
 * Admin pages use a separate shell — they do NOT render this component.
 */
export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
