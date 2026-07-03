import { ShieldCheck, Camera, MessageCircle, Sparkles } from "lucide-react";
import { Section } from "../components/common/Section";
import { BackButton } from "../components/common/BackButton";

const pillars = [
  { icon: Sparkles, title: "Curated listings", body: "Every listing is reviewed for quality, accuracy, and provenance." },
  { icon: ShieldCheck, title: "Verified sellers", body: "Sellers complete identity checks before they can publish." },
  { icon: Camera, title: "Quality photography", body: "Listings meet a baseline for image quality so you can see the details." },
  { icon: MessageCircle, title: "Direct enquiries", body: "Buyer-seller conversations happen on-platform so listing context stays attached." },
];

export function About() {
  return (
    <div className="pb-16">
      <Section className="pt-16 md:pt-24">
        <BackButton />
        <div className="max-w-3xl">
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            About & Trust
          </div>
          <h1 className="mt-3" style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", letterSpacing: "-0.025em", fontWeight: 500, lineHeight: 1.1 }}>
            A marketplace built for the people who care about the details.
          </h1>
          <p className="mt-5 text-muted-foreground" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
            321Sold exists for enthusiasts, collectors, and premium automotive lifestyle buyers. We curate listings so you do not have to wade through noise, and we stand behind the sellers we host.
          </p>
        </div>
      </Section>

      <Section className="mt-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-3xl border border-border bg-background p-7">
              <Icon className="size-5" />
              <div className="mt-5" style={{ fontSize: "1.0625rem" }}>{title}</div>
              <p className="mt-2 text-muted-foreground" style={{ fontSize: "0.9375rem", lineHeight: 1.55 }}>{body}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
