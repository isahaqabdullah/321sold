import { Section } from "../components/common/Section";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { FormEvent, useState } from "react";
import { useMarketplace } from "../marketplace-state";
import { BackButton } from "../components/common/BackButton";

export function Contact() {
  const { submitContactRequest } = useMarketplace();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [receivedId, setReceivedId] = useState("");

  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const request = submitContactRequest({
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      message: form.message,
    });
    setReceivedId(request.id);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="pb-16">
      <Section className="pt-16 md:pt-24">
        <BackButton />
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <div className="text-muted-foreground" style={{ fontSize: "0.8125rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              Contact
            </div>
            <h1 className="mt-3" style={{ fontSize: "clamp(2.25rem, 4.5vw, 3rem)", letterSpacing: "-0.025em", fontWeight: 500, lineHeight: 1.1 }}>
              Send us a marketplace enquiry.
            </h1>
            <p className="mt-5 max-w-md text-muted-foreground" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
              Use this form for account, listing, or marketplace questions. Buying and selling stays directly between buyer and seller.
            </p>
            <div className="mt-8 space-y-2 text-muted-foreground" style={{ fontSize: "0.9375rem" }}>
              <div>contact@321sold.example</div>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl border border-border bg-background p-7 md:p-10">
            <div className="grid gap-5">
              {receivedId ? (
                <div className="rounded-2xl border border-border bg-muted/40 px-4 py-3 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                  Enquiry {receivedId} received.
                </div>
              ) : null}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>Name</label>
                  <Input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    required
                    placeholder="Your name"
                    className="mt-2 h-12 rounded-xl bg-background"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>Email</label>
                  <Input
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    required
                    type="email"
                    placeholder="you@email.com"
                    className="mt-2 h-12 rounded-xl bg-background"
                  />
                </div>
              </div>
              <div>
                <label className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>Phone</label>
                <Input
                  value={form.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  placeholder="Optional"
                  className="mt-2 h-12 rounded-xl bg-background"
                />
              </div>
              <div>
                <label className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>What are you looking for?</label>
                <Textarea
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  required
                  rows={6}
                  placeholder="e.g. Air-cooled 911, manual transmission, under 80,000 km."
                  className="mt-2 rounded-xl bg-background"
                />
              </div>
              <Button type="submit" className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90">
                Send enquiry
              </Button>
            </div>
          </form>
        </div>
      </Section>
    </div>
  );
}
