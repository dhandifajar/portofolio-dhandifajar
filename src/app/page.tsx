import type { Metadata } from "next";
import { HomeView } from "@/components/public/HomeView";
import { buildPageMetadata } from "@/lib/seo";
import { profileData } from "@/data/profile";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  enPath: "/",
  title: `${profileData.name} — Fullstack Software Engineer`,
  description: profileData.metaDescription_en,
});

export default function HomePage() {
  return <HomeView locale="en" />;
}
