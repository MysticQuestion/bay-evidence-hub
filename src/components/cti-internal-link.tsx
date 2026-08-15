import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type CtiInternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  children: ReactNode;
};

const CTI_ROOT = "/citizens-transparency";
const CTI_PROJECT_PREFIX = `${CTI_ROOT}/projects/`;

/**
 * CTI stores navigation destinations as editorial data using concrete URLs,
 * while TanStack Router represents guide and project pages as dynamic route
 * templates. This adapter preserves readable content data and converts those
 * URLs into type-safe route templates at render time.
 */
export function CtiInternalLink({ to, children, ...anchorProps }: CtiInternalLinkProps) {
  if (to === CTI_ROOT) {
    return (
      <RouterLink to="/citizens-transparency" {...anchorProps}>
        {children}
      </RouterLink>
    );
  }

  if (to.startsWith(CTI_PROJECT_PREFIX)) {
    const project = to.slice(CTI_PROJECT_PREFIX.length);
    return (
      <RouterLink
        to="/citizens-transparency/projects/$project"
        params={{ project }}
        {...anchorProps}
      >
        {children}
      </RouterLink>
    );
  }

  if (to.startsWith(`${CTI_ROOT}/`)) {
    const guide = to.slice(CTI_ROOT.length + 1);
    return (
      <RouterLink to="/citizens-transparency/$guide" params={{ guide }} {...anchorProps}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a href={to} {...anchorProps}>
      {children}
    </a>
  );
}
