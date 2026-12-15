import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { RouteScroll } from "@/components/layout/route-scroll";
import { getPublicWhatsApp } from "@/lib/admin-data";

/** Public site shell — marketing navbar + footer around every public page.
 *  The footer WhatsApp number comes from the admin Settings module with
 *  the approved site default as fallback. */
export default async function PublicLayout({ children }: { children: ReactNode }) {
  const whatsapp = await getPublicWhatsApp();
  return (
    <>
      <RouteScroll />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer whatsapp={whatsapp} />
    </>
  );
}
