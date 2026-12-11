import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicy } from "@/components/pages/LegalPages";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — VEXNOVA LABS" },
      { name: "description", content: "How VEXNOVA LABS handles your information." },
      { property: "og:title", content: "Privacy Policy — VEXNOVA LABS" },
      { property: "og:description", content: "How VEXNOVA LABS handles your information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicy,
});
