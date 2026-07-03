import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react";
import type { Category } from "./router";
import {
  conversations as seedConversations,
  currentUser,
  listingVisualImage,
  listings as seedListings,
  type Conversation,
  type DashboardStat,
  type EmailReminderStatus,
  type Listing,
  type ListingStatus,
} from "./data/listings";

export type NewCarListingInput = {
  itemTitle: string;
  itemBrand: string;
  itemDetail: string;
  itemFit: string;
  itemMaterial: string;
  itemCondition: string;
  itemFulfillment: string;
  make: string;
  model: string;
  variant: string;
  year: string;
  bodyStyle: string;
  exteriorColor: string;
  interiorColor: string;
  specification: string;
  mileage: string;
  transmission: string;
  fuelType: string;
  engineSize: string;
  driveType: string;
  vin: string;
  keys: string;
  condition: string;
  serviceHistory: string;
  accidentHistory: string;
  modifications: string;
  financeStatus: string;
  registrationExpiry: string;
  location: string;
  description: string;
  price: string;
  priceType: string;
  videoUrl: string;
  sellerType: string;
  sellerName: string;
  phone: string;
  email: string;
  contactMethod: string;
  warranty: string;
};

export type ContactRequest = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: "Received";
  createdAt: string;
};

type MarketplaceContextValue = {
  listings: Listing[];
  activeListings: Listing[];
  conversations: Conversation[];
  dashboardStats: DashboardStat[];
  contactRequests: ContactRequest[];
  byId: (id: string) => Listing | undefined;
  similar: (listing: Listing) => Listing[];
  sellerListings: () => Listing[];
  publishListing: (category: Category, input: NewCarListingInput, photoUrls: string[]) => Listing;
  updateListingStatus: (listingId: string, status: ListingStatus) => void;
  removeListing: (listingId: string) => void;
  renewListing: (listingId: string) => void;
  startConversationForListing: (listingId: string) => string;
  sendMessage: (conversationId: string, body: string) => void;
  submitContactRequest: (request: Omit<ContactRequest, "id" | "status" | "createdAt">) => ContactRequest;
};

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const sellerListingIds = new Set(["car-911", "car-g63", "car-lc300", "part-akra", "watch-sub"]);
const lifecycleEmailStatuses: EmailReminderStatus[] = ["Scheduled", "Due soon", "Sent", "Scheduled", "Paused"];
function withLifecycleDefaults(items: Listing[]): Listing[] {
  return items.map((listing, index) => {
    const status = listing.status ?? "Active";
    const approved = status === "Active" || status === "Sold";
    return {
      ...listing,
      status,
      listedAt: listing.listedAt ?? `2026-06-${String(4 + (index % 24)).padStart(2, "0")}`,
      expiresAt: listing.expiresAt ?? `2026-0${index % 3 === 0 ? 8 : 7}-${String(12 + (index % 16)).padStart(2, "0")}`,
      emailReminderStatus: listing.emailReminderStatus ?? lifecycleEmailStatuses[index % lifecycleEmailStatuses.length],
      moderationStatus: listing.moderationStatus ?? (approved ? "Approved" : "Needs review"),
      moderationNote:
        listing.moderationNote ??
        (approved ? "Listing copy and media reviewed for marketplace fit." : "Waiting for admin review before public visibility."),
      sellerEmail: listing.sellerEmail ?? `${listing.seller.name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
      sellerPhone: listing.sellerPhone ?? `+971 50 ${String(120 + index).padStart(3, "0")} ${String(4500 + index).padStart(4, "0")}`,
    };
  });
}

function mapFulfillment(value: string): Listing["fulfillment"] | undefined {
  if (value === "Shipping") return "shipping";
  if (value === "Pickup") return "pickup";
  if (value === "Shipping or pickup") return "shipping-pickup";
  return undefined;
}

function compactSpecs(specs: Array<{ label: string; value?: string }>) {
  return specs
    .map((spec) => ({ label: spec.label, value: spec.value?.trim() ?? "" }))
    .filter((spec) => spec.value.length > 0);
}

function carSpecs(input: NewCarListingInput) {
  return compactSpecs([
    { label: "Specification", value: input.specification },
    { label: "Body style", value: input.bodyStyle },
    { label: "Exterior", value: input.exteriorColor },
    { label: "Interior", value: input.interiorColor },
    { label: "Engine", value: input.engineSize },
    { label: "Drive type", value: input.driveType },
    { label: "Service history", value: input.serviceHistory },
    { label: "Accident history", value: input.accidentHistory },
    { label: "Finance status", value: input.financeStatus },
    { label: "Registration expiry", value: input.registrationExpiry },
    { label: "Keys", value: input.keys },
    { label: "Modifications", value: input.modifications },
    { label: "Warranty", value: input.warranty },
    { label: "Price type", value: input.priceType },
    { label: "Video", value: input.videoUrl },
    { label: "Preferred contact", value: input.contactMethod },
  ]);
}

function itemSpecs(category: Category, input: NewCarListingInput, fulfillment: Listing["fulfillment"] | undefined) {
  const fulfillmentLabel =
    fulfillment === "shipping-pickup"
      ? "Shipping or pickup"
      : fulfillment === "shipping"
        ? "Shipping"
        : fulfillment === "pickup"
          ? "Pickup"
          : "";

  if (category === "parts") {
    return compactSpecs([
      { label: "Fits", value: input.itemFit },
      { label: "Category", value: input.itemDetail },
      { label: "Material", value: input.itemMaterial },
      { label: "Fulfillment", value: fulfillmentLabel },
      { label: "Condition", value: input.itemCondition },
      { label: "Price type", value: input.priceType },
      { label: "Video", value: input.videoUrl },
      { label: "Preferred contact", value: input.contactMethod },
    ]);
  }

  if (category === "watches") {
    return compactSpecs([
      { label: "Reference", value: input.itemDetail },
      { label: "Set / documents", value: input.itemFulfillment },
      { label: "Condition", value: input.itemCondition },
      { label: "Price type", value: input.priceType },
      { label: "Video", value: input.videoUrl },
      { label: "Preferred contact", value: input.contactMethod },
    ]);
  }

  return compactSpecs([
    { label: "Type", value: input.itemDetail },
    { label: "Material", value: input.itemMaterial },
    { label: "Fulfillment", value: fulfillmentLabel },
    { label: "Condition", value: input.itemCondition },
    { label: "Price type", value: input.priceType },
    { label: "Video", value: input.videoUrl },
    { label: "Preferred contact", value: input.contactMethod },
  ]);
}

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(() => withLifecycleDefaults(seedListings));
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);

  const activeListings = useMemo(() => listings.filter((listing) => listing.status === "Active"), [listings]);

  const byId = useCallback((id: string) => listings.find((listing) => listing.id === id), [listings]);

  const similar = useCallback(
    (listing: Listing) =>
      activeListings.filter((candidate) => candidate.category === listing.category && candidate.id !== listing.id).slice(0, 3),
    [activeListings],
  );

  const sellerListings = useCallback(
    () => listings.filter((listing) => sellerListingIds.has(listing.id) || listing.seller.id === currentUser.id),
    [listings],
  );

  const dashboardStats = useMemo<DashboardStat[]>(() => {
    const mine = sellerListings();
    const active = mine.filter((listing) => listing.status === "Active").length;
    const views = mine.reduce((sum, listing) => sum + (listing.views ?? 0), 0);
    const enquiries = mine.reduce((sum, listing) => sum + (listing.enquiries ?? 0), 0);
    return [
      { label: "Active listings", value: String(active), trend: "Ready for enquiries" },
      { label: "30-day views", value: new Intl.NumberFormat("en-AE").format(views), trend: "Session total" },
      { label: "Enquiries", value: String(enquiries), trend: "Across all listings" },
      { label: "Saved by buyers", value: String(mine.reduce((sum, listing) => sum + (listing.saves ?? 0), 0)), trend: "Visible buyer interest" },
    ];
  }, [sellerListings]);

  const publishListing = useCallback((category: Category, input: NewCarListingInput, photoUrls: string[]) => {
    const id = `${category}-demo-${Date.now()}`;
    const isCar = category === "cars";
    const title = isCar
      ? [input.year, input.make, input.model, input.variant].filter(Boolean).join(" ")
      : input.itemTitle.trim();
    const brand = isCar ? input.make : input.itemBrand;
    const detail = isCar ? [input.bodyStyle, input.exteriorColor].filter(Boolean).join(" - ") : input.itemDetail;
    const generatedImage = listingVisualImage(title || "New listing preview");
    const image = photoUrls[0] ?? generatedImage;
    const gallery = photoUrls.length ? photoUrls : [generatedImage];
    const shippingFulfillment = mapFulfillment(input.itemFulfillment);
    const watchHasDocuments = input.itemFulfillment === "Full set" || input.itemFulfillment === "Box and papers";
    const listing: Listing = {
      id,
      category,
      listingType: "buy-now",
      title,
      subtitle: detail,
      price: Number(input.price) || 0,
      image,
      gallery,
      year: isCar ? Number(input.year) || undefined : undefined,
      mileageKm: isCar ? Number(input.mileage) || undefined : undefined,
      transmission: isCar ? input.transmission : undefined,
      location: input.location,
      condition: isCar ? input.condition : input.itemCondition,
      brand,
      model: isCar ? input.model : input.itemDetail,
      fits: category === "parts" ? input.itemFit : undefined,
      fitsVehicle: category === "parts" ? input.itemFit : undefined,
      bodyStyle: isCar ? input.bodyStyle : undefined,
      fuelType: isCar ? input.fuelType : undefined,
      sellerType: input.sellerType === "Dealer" ? "dealer" : "private",
      partCategory: category === "parts" ? input.itemDetail : undefined,
      material: category === "parts" || category === "cool-stuff" ? input.itemMaterial : undefined,
      fulfillment: category === "watches" ? undefined : shippingFulfillment,
      reference: category === "watches" ? input.itemDetail : undefined,
      fullSet: category === "watches" ? input.itemFulfillment === "Full set" : undefined,
      box: category === "watches" ? watchHasDocuments : undefined,
      papers: category === "watches" ? watchHasDocuments : undefined,
      type: category === "cool-stuff" ? input.itemDetail : undefined,
      warranty: isCar ? input.warranty.trim().length > 0 : undefined,
      status: "Active",
      views: 0,
      enquiries: 0,
      saves: 0,
      specs: isCar ? carSpecs(input) : itemSpecs(category, input, shippingFulfillment),
      description: input.description,
      seller: {
        id: currentUser.id,
        name: input.sellerName || currentUser.name,
        location: input.location,
        verified: currentUser.verified,
        rating: 4.9,
        avatar: currentUser.avatar,
        joined: "2026",
        responseTime: "Usually replies within 1 hour",
      },
      listedAt: "2026-07-02",
      expiresAt: "2026-08-31",
      emailReminderStatus: "Scheduled",
      moderationStatus: "Approved",
      moderationNote: "Seller-published listing is live and available for buyer enquiries.",
      sellerEmail: input.email,
      sellerPhone: input.phone,
    };

    sellerListingIds.add(id);
    setListings((current) => [listing, ...current]);
    return listing;
  }, []);

  const updateListingStatus = useCallback((listingId: string, status: ListingStatus) => {
    setListings((current) =>
      current.map((listing) =>
        listing.id === listingId
          ? {
              ...listing,
              status,
              moderationStatus: status === "Removed" ? "Removed" : status === "Draft" ? "Needs review" : "Approved",
              moderationNote:
                status === "Removed"
                  ? "Removed by admin."
                  : status === "Expired"
                    ? "Listing expired and is hidden from public browse."
                    : "Status updated in the demo session.",
              emailReminderStatus: status === "Removed" || status === "Sold" ? "Paused" : listing.emailReminderStatus,
            }
          : listing,
      ),
    );
  }, []);

  const removeListing = useCallback((listingId: string) => updateListingStatus(listingId, "Removed"), [updateListingStatus]);

  const renewListing = useCallback((listingId: string) => {
    setListings((current) =>
      current.map((listing) =>
        listing.id === listingId
          ? {
              ...listing,
              status: listing.status === "Expired" ? "Active" : listing.status,
              expiresAt: "2026-09-30",
              renewedAt: "2026-07-02",
              emailReminderStatus: "Scheduled",
              moderationStatus: listing.moderationStatus === "Removed" ? "Removed" : "Approved",
              moderationNote: "Listing renewed for another cycle in the demo session.",
            }
          : listing,
      ),
    );
  }, []);

  const startConversationForListing = useCallback(
    (listingId: string) => {
      const existing = conversations.find((conversation) => conversation.listingId === listingId);
      if (existing) return existing.id;
      const listing = byId(listingId);
      const id = `conv-${listingId}`;
      if (!listing) return conversations[0]?.id ?? id;

      const conversation: Conversation = {
        id,
        listingId,
        participantId: listing.seller.id,
        lastMessage: "Conversation started. Send the seller a question.",
        time: "Now",
        unread: false,
        messages: [{ id: `${id}-intro`, from: "them", text: "Thanks for your interest. What would you like to know?", time: "Now" }],
      };

      setConversations((current) => current.some((item) => item.id === id) ? current : [conversation, ...current]);
      return id;
    },
    [byId, conversations],
  );

  const sendMessage = useCallback((conversationId: string, body: string) => {
    const text = body.trim();
    if (!text) return;
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              lastMessage: text,
              time: "Now",
              unread: false,
              messages: [
                ...conversation.messages,
                { id: `${conversation.id}-${conversation.messages.length + 1}`, from: "me", text, time: "Now" },
              ],
            }
          : conversation,
      ),
    );
  }, []);

  const submitContactRequest = useCallback((request: Omit<ContactRequest, "id" | "status" | "createdAt">) => {
    const created: ContactRequest = {
      ...request,
      id: `contact-${Date.now()}`,
      status: "Received",
      createdAt: "2026-07-02",
    };
    setContactRequests((current) => [created, ...current]);
    return created;
  }, []);

  const value = useMemo(
    () => ({
      listings,
      activeListings,
      conversations,
      dashboardStats,
      contactRequests,
      byId,
      similar,
      sellerListings,
      publishListing,
      updateListingStatus,
      removeListing,
      renewListing,
      startConversationForListing,
      sendMessage,
      submitContactRequest,
    }),
    [
      activeListings,
      byId,
      contactRequests,
      conversations,
      dashboardStats,
      listings,
      publishListing,
      removeListing,
      renewListing,
      sellerListings,
      sendMessage,
      similar,
      startConversationForListing,
      submitContactRequest,
      updateListingStatus,
    ],
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const value = useContext(MarketplaceContext);
  if (!value) throw new Error("useMarketplace must be used inside MarketplaceProvider");
  return value;
}
