import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_TOPICS = new Set([
  "monthly_digest",
  "major_investigations",
  "weekly_synthesis",
  "shelter_flyers",
]);

interface SubscribeRequestBody {
  email?: unknown;
  topics?: unknown;
  role?: unknown;
  company?: unknown; // honeypot
  consent?: unknown;
  sourcePath?: unknown;
}

export const Route = createFileRoute("/api/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: SubscribeRequestBody;
        try {
          body = (await request.json()) as SubscribeRequestBody;
        } catch {
          return Response.json(
            { ok: false, error: "Invalid request payload." },
            { status: 400 },
          );
        }

        // Honeypot check
        if (typeof body.company === "string" && body.company.trim() !== "") {
          return Response.json({ ok: true, mode: "filtered" });
        }

        const email =
          typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        if (!EMAIL_PATTERN.test(email) || email.length > 320) {
          return Response.json(
            { ok: false, error: "Please enter a valid email address." },
            { status: 400 },
          );
        }

        if (body.consent !== true) {
          return Response.json(
            {
              ok: false,
              error: "Please confirm consent to receive Bay Evidence release emails.",
            },
            { status: 400 },
          );
        }

        const rawTopics = Array.isArray(body.topics) ? body.topics : [];
        const topics = rawTopics
          .filter((t): t is string => typeof t === "string" && ALLOWED_TOPICS.has(t));
        const selectedTopics =
          topics.length > 0 ? topics : ["monthly_digest", "major_investigations"];
        const subscriberRole =
          typeof body.role === "string" ? body.role.trim().slice(0, 64) : "";
        const sourcePath =
          typeof body.sourcePath === "string"
            ? body.sourcePath.trim().slice(0, 120)
            : "/newsletters";

        const resendApiKey = process.env.RESEND_API_KEY?.trim();
        const resendAudienceId = process.env.RESEND_AUDIENCE_ID?.trim();
        const resendFrom =
          process.env.RESEND_FROM_EMAIL?.trim() ||
          "Bay Evidence Desk <digest@bayevidence.com>";
        const editorEmail =
          process.env.BAY_EVIDENCE_EDITOR_EMAIL?.trim() || "editor@bayevidence.com";

        let storedInResend = false;
        let storedInSupabase = false;

        // 1. Store contact in Resend Audience (if configured)
        if (resendApiKey && resendAudienceId) {
          try {
            const contactRes = await fetch(
              `https://api.resend.com/audiences/${encodeURIComponent(resendAudienceId)}/contacts`,
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${resendApiKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  email,
                  first_name: subscriberRole || undefined,
                  last_name: selectedTopics.join(","),
                  unsubscribed: false,
                }),
              },
            );
            if (contactRes.ok || contactRes.status === 409) {
              storedInResend = true;
            }
          } catch (err) {
            console.error("[subscribe] Resend audience error:", err);
          }
        }

        // 2. Send welcome confirmation + editor notification via Resend (if RESEND_API_KEY is set)
        if (resendApiKey) {
          const topicLabels: Record<string, string> = {
            monthly_digest: "Monthly Evidence Digest Letter (1st of month)",
            major_investigations: "Major Investigations & Follow-the-Money Audits",
            weekly_synthesis: "Weekly Three-County Evidence Synthesis",
            shelter_flyers: "Updated 2-1-1 Flyers & Survival Guides",
          };
          const formattedList = selectedTopics
            .map((t) => `• ${topicLabels[t] ?? t}`)
            .join("\n");

          try {
            await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${resendApiKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: resendFrom,
                to: [email],
                reply_to: editorEmail,
                subject: "Confirmed: Bay Evidence Release List",
                text: [
                  "You are subscribed to the Bay Evidence release list.",
                  "",
                  "Selected briefings:",
                  formattedList,
                  "",
                  "Browse current publications anytime:",
                  "• Live Newsroom: https://bayevidence.com/newsroom",
                  "• Research Reports & Weekly Syntheses: https://bayevidence.com/reports",
                  "• Monthly Evidence Digests: https://bayevidence.com/newsletters",
                  "• 2-1-1 Shelter Flyers & 76-Page Survival Guide: https://bayevidence.com/flyers",
                  "",
                  "To update preferences or unsubscribe at any time, reply directly to editor@bayevidence.com with 'Unsubscribe'.",
                  "",
                  "— Bay Evidence · West Oakland, California",
                  "Bay Evidence · West Oakland, California",
                  "https://bayevidence.com",
                ].join("\n"),
              }),
            });

            // Notify editor inbox if no audience ID was configured yet so zero signups are missed
            if (!storedInResend) {
              await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${resendApiKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  from: resendFrom,
                  to: [editorEmail],
                  subject: `New Bay Evidence subscriber: ${email}`,
                  text: `Subscriber: ${email}\nTopics: ${selectedTopics.join(", ")}\nRole: ${subscriberRole || "unspecified"}\nSource: ${sourcePath}`,
                }),
              });
              storedInResend = true;
            }
          } catch (err) {
            console.error("[subscribe] Resend welcome email error:", err);
          }
        }

        // 3. Also store in Supabase cti_download_leads if Supabase env vars are configured
        const supabaseUrl =
          process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
        const supabaseKey =
          process.env.SUPABASE_SERVICE_ROLE_KEY ||
          process.env.SUPABASE_PUBLISHABLE_KEY ||
          process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

        if (supabaseUrl && supabaseKey) {
          try {
            const sbRes = await fetch(
              `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/cti_download_leads`,
              {
                method: "POST",
                headers: {
                  apikey: supabaseKey,
                  Authorization: `Bearer ${supabaseKey}`,
                  "Content-Type": "application/json",
                  Prefer: "return=minimal",
                },
                body: JSON.stringify({
                  email,
                  consent: true,
                  consent_version: "bay-evidence-release-list-v1",
                  source: `newsletter:${selectedTopics.join("+")}${subscriberRole ? `:${subscriberRole}` : ""}`,
                  landing_path: sourcePath,
                }),
              },
            );
            if (sbRes.ok || sbRes.status === 409) {
              storedInSupabase = true;
            }
          } catch (err) {
            console.error("[subscribe] Supabase insert error:", err);
          }
        }

        if (storedInResend || storedInSupabase) {
          return Response.json({
            ok: true,
            mode: "automated",
            topics: selectedTopics,
          });
        }

        // Graceful fallback mode before RESEND_API_KEY is added in Vercel env vars:
        // instructs the UI to offer 1-click direct dispatch to editor@bayevidence.com so zero leads are lost.
        return Response.json({
          ok: true,
          mode: "direct_relay",
          topics: selectedTopics,
          mailtoFallback: `mailto:${editorEmail}?subject=${encodeURIComponent(
            "Bay Evidence Release List Subscription",
          )}&body=${encodeURIComponent(
            `Please add ${email} to the Bay Evidence release list.\n\nSelected feeds: ${selectedTopics.join(", ")}\nRole / affiliation: ${subscriberRole || "Reader"}`,
          )}`,
        });
      },
    },
  },
});
