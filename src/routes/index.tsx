import { createFileRoute } from "@tanstack/react-router";
import PortablePage from "../../page.tsx";

export const Route = createFileRoute("/")({
  component: PortablePage,
});
