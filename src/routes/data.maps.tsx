import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/data/maps")({
  beforeLoad: () => {
    throw redirect({ to: "/data", statusCode: 301, replace: true });
  },
});
