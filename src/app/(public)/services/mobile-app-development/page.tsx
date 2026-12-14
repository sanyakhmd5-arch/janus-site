import type { Metadata } from "next";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";
import { MobileAppPage } from "@/components/services/mobile-app-page";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "تطوير تطبيقات الهاتف",
    descAr: "تجارب هاتف حديثة مصمّمة حول المستخدم واحتياجات العمل.",
    path: "/services/mobile-app-development",
    pageTitle: lang === "ar" ? "تطوير تطبيقات الهاتف" : "Mobile App Development",
    pageDescription:
      lang === "ar"
        ? "تجارب هاتف حديثة مصمّمة حول المستخدم واحتياجات العمل."
        : "Modern mobile experiences designed around users and business needs.",
  });
}

export default function Page() {
  return <MobileAppPage />;
}
