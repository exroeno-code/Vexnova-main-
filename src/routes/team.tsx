import { createFileRoute } from "@tanstack/react-router";
import TeamPage from "@/components/pages/TeamPage";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — VEXNOVA LABS" },
      { name: "description", content: "Meet the team behind VEXNOVA LABS and how we work." },
      { property: "og:title", content: "Our Team — VEXNOVA LABS" },
      { property: "og:description", content: "Meet the team behind VEXNOVA LABS and how we work." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});
