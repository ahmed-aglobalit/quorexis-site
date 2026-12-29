import { getTranslations } from "next-intl/server";
import OffresPage from "@/sites/sales/components/OffresPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    title: `${locale === "fr" ? "Offres" : "Offers"} - ${t("title")}`,
    description: locale === "fr"
      ? "Découvrez nos formules Starter, Growth et Scale pour construire votre pipeline B2B."
      : "Discover our Starter, Growth and Scale plans to build your B2B pipeline.",
  };
}

export default function Page() {
  return <OffresPage />;
}
