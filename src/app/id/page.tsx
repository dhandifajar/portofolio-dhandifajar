import type { Metadata } from "next";
import { HomeView } from "@/components/public/HomeView";
import { buildPageMetadata } from "@/lib/seo";
import { profileData } from "@/data/profile";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  enPath: "/",
  title: `${profileData.name} — Fullstack Software Engineer`,
  description: profileData.metaDescription_id,
});

export default function HomeIdPage() {
  return <HomeView locale="id" />;
}
