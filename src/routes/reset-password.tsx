import { createFileRoute } from "@tanstack/react-router";
import { ResetPassword } from "@/components/ResetPassword";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset your password — VEXNOVA LABS" },
      { name: "description", content: "Set a new password for your VEXNOVA LABS account." },
      { property: "og:title", content: "Reset your password — VEXNOVA LABS" },
      { property: "og:description", content: "Set a new password for your VEXNOVA LABS account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPassword,
});
