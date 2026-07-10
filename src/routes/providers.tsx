import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/providers")({
  beforeLoad: () => {
    throw redirect({ to: "/systems-review" });
  },
  component: () => null,
});
