import { BadgeCheck, MapPin, Settings, MessageSquare, Heart } from "lucide-react";
import { useNav } from "../router";
import { Section } from "../components/common/Section";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { currentUser } from "../data/listings";
import { ListingGrid } from "../components/listings/ListingCard";
import { useSavedListings } from "../saved-listings";
import { useMarketplace } from "../marketplace-state";
import { BackButton } from "../components/common/BackButton";

export function Profile() {
  const { navigate, setLoggedIn } = useNav();
  const { savedIds } = useSavedListings();
  const { byId, sellerListings } = useMarketplace();
  const mine = sellerListings();
  const saved = savedIds.map((id) => byId(id)).filter(Boolean);
  return (
    <div className="pb-16">
      <Section className="pt-12 md:pt-16">
        <BackButton />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Avatar className="size-20">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 style={{ fontSize: "1.625rem", letterSpacing: "-0.02em", fontWeight: 500 }}>{currentUser.name}</h1>
                {currentUser.verified && <BadgeCheck className="size-5" />}
              </div>
              <div className="mt-1 flex items-center gap-1 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
                <MapPin className="size-3.5" /> {currentUser.location}
              </div>
            </div>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
            <Button variant="outline" onClick={() => navigate({ name: "messages" })} className="rounded-full border-border bg-background">
              <MessageSquare className="size-4" /> Messages
            </Button>
            <Button variant="outline" className="rounded-full border-border bg-background">
              <Settings className="size-4" /> Settings
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setLoggedIn(false);
                navigate({ name: "home" });
              }}
              className="col-span-2 rounded-full text-muted-foreground hover:text-foreground sm:col-span-1"
            >
              Sign out
            </Button>
          </div>
        </div>
      </Section>

      <Section className="mt-12">
        <Tabs defaultValue="listings">
          <TabsList className="rounded-full bg-muted">
            <TabsTrigger value="listings" className="rounded-full">My listings</TabsTrigger>
            <TabsTrigger value="saved" className="rounded-full">
              <Heart className="size-3.5" /> Saved
            </TabsTrigger>
          </TabsList>
          <TabsContent value="listings" className="mt-8">
            <ListingGrid items={mine} />
          </TabsContent>
          <TabsContent value="saved" className="mt-8">
            <ListingGrid items={saved} />
          </TabsContent>
        </Tabs>
      </Section>
    </div>
  );
}
