import { createFileRoute } from "@tanstack/react-router";
import { TermsOfService } from "@/components/pages/LegalPages";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — VEXNOVA LABS" },
      { name: "description", content: "The terms for using VEXNOVA LABS services and this website." },
      { property: "og:title", content: "Terms of Service — VEXNOVA LABS" },
      { property: "og:description", content: "The terms for using VEXNOVA LABS services and this website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsOfService,
});
