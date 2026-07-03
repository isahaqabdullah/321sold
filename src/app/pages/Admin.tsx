import { AlertTriangle, CheckCircle2, Clock, Mail, RotateCw, ShieldCheck, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { PageHeader } from "../components/common/PageHeader";
import { Section } from "../components/common/Section";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { formatPrice, type ListingStatus } from "../data/listings";
import { useMarketplace } from "../marketplace-state";

const statusStyles: Record<ListingStatus, string> = {
  Active: "bg-foreground text-background",
  Draft: "bg-muted text-foreground",
  Sold: "bg-background text-muted-foreground border border-border",
  Expired: "bg-background text-muted-foreground border border-border",
  Removed: "bg-destructive text-destructive-foreground",
};

const statusOptions: ListingStatus[] = ["Active", "Draft", "Sold", "Expired", "Removed"];

export function Admin() {
  const { listings, updateListingStatus, removeListing, renewListing } = useMarketplace();
  const activeCount = listings.filter((listing) => listing.status === "Active").length;
  const attentionCount = listings.filter((listing) => listing.status === "Draft" || listing.status === "Expired").length;
  const expiringCount = listings.filter((listing) => listing.emailReminderStatus === "Due soon").length;
  const removedCount = listings.filter((listing) => listing.status === "Removed").length;

  return (
    <div className="pb-16">
      <PageHeader
        showBack
        eyebrow="Admin"
        title="Moderation"
        description="Review marketplace listings, lifecycle status, seller metadata, expiry, and email reminders without participating in transactions."
        meta={
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            {listings.length} listings
          </div>
        }
      />

      <Section className="mt-10">
        <div className="grid gap-3 md:grid-cols-4">
          <AdminMetric icon={<ShieldCheck className="size-4" />} label="Active" value={activeCount} />
          <AdminMetric icon={<Clock className="size-4" />} label="Needs attention" value={attentionCount} />
          <AdminMetric icon={<Mail className="size-4" />} label="Reminder due" value={expiringCount} />
          <AdminMetric icon={<AlertTriangle className="size-4" />} label="Removed" value={removedCount} />
        </div>
      </Section>

      <Section className="mt-10">
        <div className="grid gap-3 md:hidden">
          {listings.map((listing) => (
            <article key={listing.id} className="rounded-2xl border border-border bg-background p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="line-clamp-2" style={{ fontSize: "1rem", letterSpacing: "-0.01em" }}>{listing.title}</h2>
                  <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                    {formatPrice(listing.price)} · {listing.category}
                  </div>
                </div>
                <Badge className={"shrink-0 rounded-full px-2.5 " + statusStyles[listing.status ?? "Active"]}>
                  {listing.status}
                </Badge>
              </div>

              <div className="mt-4 grid gap-3 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                <div>
                  <div className="text-foreground">{listing.seller.name}</div>
                  <div className="mt-1 break-words">{listing.sellerEmail}</div>
                  <div>{listing.sellerPhone}</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-foreground">Expiry</div>
                    <div className="mt-1">{formatDate(listing.expiresAt)}</div>
                  </div>
                  <div>
                    <div className="text-foreground">Reminder</div>
                    <div className="mt-1">{listing.emailReminderStatus}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground" />
                  <span>{listing.moderationNote}</span>
                </div>
              </div>

              <div className="mt-4">
                <Select
                  value={listing.status ?? "Active"}
                  onValueChange={(value) => updateListingStatus(listing.id, value as ListingStatus)}
                >
                  <SelectTrigger className="h-11 rounded-full border-border bg-muted/60">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => renewListing(listing.id)}
                  className="h-11 rounded-full border-border bg-background"
                >
                  <RotateCw className="size-4" />
                  Renew
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => removeListing(listing.id)}
                  disabled={listing.status === "Removed"}
                  className="h-11 rounded-full text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                  Remove
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="hidden overflow-hidden rounded-2xl border border-border bg-background md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[260px] px-4">Listing</TableHead>
                <TableHead className="min-w-[230px]">Seller metadata</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead>Email reminder</TableHead>
                <TableHead className="min-w-[260px]">Moderation note</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="px-4">
                    <div className="font-medium">{listing.title}</div>
                    <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      {formatPrice(listing.price)} · {listing.category}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>{listing.seller.name}</div>
                    <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      {listing.sellerEmail}
                    </div>
                    <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                      {listing.sellerPhone}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex min-w-40 flex-col gap-2">
                      <Badge className={"w-fit rounded-full px-2.5 " + statusStyles[listing.status ?? "Active"]}>
                        {listing.status}
                      </Badge>
                      <Select
                        value={listing.status ?? "Active"}
                        onValueChange={(value) => updateListingStatus(listing.id, value as ListingStatus)}
                      >
                        <SelectTrigger className="h-9 rounded-full border-border bg-muted/60">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>{formatDate(listing.expiresAt)}</div>
                    {listing.renewedAt ? (
                      <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                        Renewed {formatDate(listing.renewedAt)}
                      </div>
                    ) : null}
                  </TableCell>
                  <TableCell>
                    <div className="inline-flex items-center gap-2 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                      <Mail className="size-4" />
                      {listing.emailReminderStatus}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-start gap-2 text-muted-foreground" style={{ fontSize: "0.875rem", whiteSpace: "normal" }}>
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-foreground" />
                      <span>{listing.moderationNote}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => renewListing(listing.id)}
                        className="h-9 rounded-full border-border bg-background"
                      >
                        <RotateCw className="size-4" />
                        Renew
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => removeListing(listing.id)}
                        disabled={listing.status === "Removed"}
                        className="h-9 rounded-full text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                        Remove
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>
    </div>
  );
}

function AdminMetric({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5">
      <div className="flex items-center justify-between text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
        <span>{label}</span>
        {icon}
      </div>
      <div className="mt-3" style={{ fontSize: "1.5rem", letterSpacing: "-0.02em" }}>
        {value}
      </div>
    </div>
  );
}

function formatDate(value?: string) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en-AE", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
}
