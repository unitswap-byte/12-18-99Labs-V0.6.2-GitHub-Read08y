import { createFileRoute } from "@tanstack/react-router";
import { AdminStudio } from "@/components/admin-studio";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "99 Labs Admin Studio" }],
  }),
  component: AdminStudio,
});
