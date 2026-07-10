import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/people")({
  beforeLoad: () => {
    throw redirect({ to: "/systems-review" });
  },
  component: () => null,
});
