import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VEXNOVA LABS — Technology for Your Business | IT Services in Kenya" },
      { name: "description", content: "Practical computer setup, network installation, repairs, and AI workflow audits for businesses in Kenya." },
      { property: "og:title", content: "VEXNOVA LABS — Technology for Your Business | IT Services in Kenya" },
      { property: "og:description", content: "Practical computer setup, network installation, repairs, and AI workflow audits for businesses in Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
