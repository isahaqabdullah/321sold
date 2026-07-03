import { createContext, useContext, useState, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";

export type Category = "cars" | "parts" | "watches" | "cool-stuff";
export type BrowseSort = "newest" | "price-low" | "price-high" | "mileage-low" | "most-saved";
export type BrowseFilters = {
  query: string;
  brand: string;
  condition: string;
  location: string;
  transmission: string;
  priceBand: string;
  mileageBand: string;
  model: string;
  yearBand: string;
  bodyStyle: string;
  fuelType: string;
  sellerType: string;
  partCategory: string;
  fitsVehicle: string;
  oemType: string;
  material: string;
  position: string;
  fulfillment: string;
  reference: string;
  fullSet: string;
  box: string;
  papers: string;
  movement: string;
  caseSize: string;
  caseMaterial: string;
  braceletMaterial: string;
  dialColor: string;
  type: string;
  era: string;
  limitedEdition: string;
  provenance: string;
};

export const emptyBrowseFilters: BrowseFilters = {
  query: "",
  brand: "all",
  condition: "all",
  location: "all",
  transmission: "all",
  priceBand: "all",
  mileageBand: "all",
  model: "all",
  yearBand: "all",
  bodyStyle: "all",
  fuelType: "all",
  sellerType: "all",
  partCategory: "all",
  fitsVehicle: "all",
  oemType: "all",
  material: "all",
  position: "all",
  fulfillment: "all",
  reference: "all",
  fullSet: "all",
  box: "all",
  papers: "all",
  movement: "all",
  caseSize: "all",
  caseMaterial: "all",
  braceletMaterial: "all",
  dialColor: "all",
  type: "all",
  era: "all",
  limitedEdition: "all",
  provenance: "all",
};

export type Route =
  | { name: "home" }
  | { name: "category"; category: Category }
  | { name: "listing"; id: string }
  | { name: "sell" }
  | { name: "auth"; mode?: "login" | "signup" | "forgot" }
  | { name: "profile" }
  | { name: "saved" }
  | { name: "messages"; conversationId?: string }
  | { name: "dashboard" }
  | { name: "admin" }
  | { name: "about" }
  | { name: "contact" };

type Ctx = {
  route: Route;
  navigate: (r: Route, options?: { preserveSearch?: boolean }) => void;
  isLoggedIn: boolean;
  setLoggedIn: (v: boolean) => void;
  browseFilters: BrowseFilters;
  setBrowseFilters: (v: BrowseFilters, pathOverride?: string) => void;
  resetBrowseFilters: () => void;
  browseSort: BrowseSort;
  setBrowseSort: (v: BrowseSort, pathOverride?: string) => void;
};

const NavContext = createContext<Ctx | null>(null);
const AUTH_STORAGE_KEY = "321sold:demo-auth:v1";

export function NavProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const rrNavigate = useNavigate();
  const [isLoggedIn, setLoggedInState] = useState(() =>
    typeof window !== "undefined" ? window.localStorage.getItem(AUTH_STORAGE_KEY) === "true" : false,
  );
  const route = routeFromPath(location.pathname);
  const browseFilters = filtersFromSearch(location.search);
  const browseSort = sortFromSearch(location.search);
  const setLoggedIn = (value: boolean) => {
    setLoggedInState(value);
    if (typeof window !== "undefined") {
      if (value) window.localStorage.setItem(AUTH_STORAGE_KEY, "true");
      else window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };
  const navigate = (r: Route, options?: { preserveSearch?: boolean }) => {
    rrNavigate(pathForRoute(r) + (options?.preserveSearch ? location.search : ""));
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };
  const setBrowseFilters = (filters: BrowseFilters, pathOverride?: string) => {
    rrNavigate({
      pathname: pathOverride ?? location.pathname,
      search: searchFromBrowse(filters, browseSort),
    });
  };
  const resetBrowseFilters = () => {
    rrNavigate({ pathname: location.pathname, search: searchFromBrowse(emptyBrowseFilters, browseSort) });
  };
  const setBrowseSort = (sort: BrowseSort, pathOverride?: string) => {
    rrNavigate({
      pathname: pathOverride ?? location.pathname,
      search: searchFromBrowse(browseFilters, sort),
    });
  };
  return (
    <NavContext.Provider
      value={{
        route,
        navigate,
        isLoggedIn,
        setLoggedIn,
        browseFilters,
        setBrowseFilters,
        resetBrowseFilters,
        browseSort,
        setBrowseSort,
      }}
    >
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  const v = useContext(NavContext);
  if (!v) throw new Error("useNav must be inside NavProvider");
  return v;
}

export const categoryLabel = (c: Category) =>
  c === "cars" ? "Cars" : c === "parts" ? "Parts" : c === "watches" ? "Watches" : "Cool Stuff";

export const categoryPath = (c: Category) => (c === "cool-stuff" ? "/cool-stuff" : `/${c}`);

export function pathForRoute(route: Route) {
  switch (route.name) {
    case "home": return "/";
    case "category": return categoryPath(route.category);
    case "listing": return `/listing/${route.id}`;
    case "sell": return "/sell";
    case "auth": return route.mode && route.mode !== "login" ? `/login?mode=${route.mode}` : "/login";
    case "profile": return "/profile";
    case "saved": return "/saved";
    case "messages": return route.conversationId ? `/messages/${route.conversationId}` : "/messages";
    case "dashboard": return "/dashboard";
    case "admin": return "/admin";
    case "about": return "/about";
    case "contact": return "/contact";
  }
}

function routeFromPath(pathname: string): Route {
  const [, first, second] = pathname.split("/");
  if (!first) return { name: "home" };
  if (first === "cars" || first === "parts" || first === "watches" || first === "cool-stuff") {
    return { name: "category", category: first };
  }
  if (first === "listing" && second) return { name: "listing", id: second };
  if (first === "sell") return { name: "sell" };
  if (first === "login") return { name: "auth", mode: "login" };
  if (first === "profile") return { name: "profile" };
  if (first === "saved") return { name: "saved" };
  if (first === "messages") return second ? { name: "messages", conversationId: second } : { name: "messages" };
  if (first === "dashboard") return { name: "dashboard" };
  if (first === "admin") return { name: "admin" };
  if (first === "about") return { name: "about" };
  if (first === "contact") return { name: "contact" };
  return { name: "home" };
}

function filtersFromSearch(search: string): BrowseFilters {
  const params = new URLSearchParams(search);
  return {
    query: params.get("q") ?? "",
    brand: params.get("brand") ?? "all",
    condition: params.get("condition") ?? "all",
    location: params.get("location") ?? "all",
    transmission: params.get("transmission") ?? "all",
    priceBand: params.get("price") ?? "all",
    mileageBand: params.get("mileage") ?? "all",
    model: params.get("model") ?? "all",
    yearBand: params.get("year") ?? "all",
    bodyStyle: params.get("bodyStyle") ?? "all",
    fuelType: params.get("fuelType") ?? "all",
    sellerType: params.get("sellerType") ?? "all",
    partCategory: params.get("partCategory") ?? "all",
    fitsVehicle: params.get("fitsVehicle") ?? "all",
    oemType: params.get("oemType") ?? "all",
    material: params.get("material") ?? "all",
    position: params.get("position") ?? "all",
    fulfillment: params.get("fulfillment") ?? "all",
    reference: params.get("reference") ?? "all",
    fullSet: params.get("fullSet") ?? "all",
    box: params.get("box") ?? "all",
    papers: params.get("papers") ?? "all",
    movement: params.get("movement") ?? "all",
    caseSize: params.get("caseSize") ?? "all",
    caseMaterial: params.get("caseMaterial") ?? "all",
    braceletMaterial: params.get("braceletMaterial") ?? "all",
    dialColor: params.get("dialColor") ?? "all",
    type: params.get("type") ?? "all",
    era: params.get("era") ?? "all",
    limitedEdition: params.get("limitedEdition") ?? "all",
    provenance: params.get("provenance") ?? "all",
  };
}

function sortFromSearch(search: string): BrowseSort {
  const value = new URLSearchParams(search).get("sort");
  return value === "price-low" || value === "price-high" || value === "mileage-low" || value === "most-saved"
    ? value
    : "newest";
}

function searchFromBrowse(filters: BrowseFilters, sort: BrowseSort) {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("q", filters.query.trim());
  if (filters.brand !== "all") params.set("brand", filters.brand);
  if (filters.condition !== "all") params.set("condition", filters.condition);
  if (filters.location !== "all") params.set("location", filters.location);
  if (filters.transmission !== "all") params.set("transmission", filters.transmission);
  if (filters.priceBand !== "all") params.set("price", filters.priceBand);
  if (filters.mileageBand !== "all") params.set("mileage", filters.mileageBand);
  if (filters.model !== "all") params.set("model", filters.model);
  if (filters.yearBand !== "all") params.set("year", filters.yearBand);
  if (filters.bodyStyle !== "all") params.set("bodyStyle", filters.bodyStyle);
  if (filters.fuelType !== "all") params.set("fuelType", filters.fuelType);
  if (filters.sellerType !== "all") params.set("sellerType", filters.sellerType);
  if (filters.partCategory !== "all") params.set("partCategory", filters.partCategory);
  if (filters.fitsVehicle !== "all") params.set("fitsVehicle", filters.fitsVehicle);
  if (filters.oemType !== "all") params.set("oemType", filters.oemType);
  if (filters.material !== "all") params.set("material", filters.material);
  if (filters.position !== "all") params.set("position", filters.position);
  if (filters.fulfillment !== "all") params.set("fulfillment", filters.fulfillment);
  if (filters.reference !== "all") params.set("reference", filters.reference);
  if (filters.fullSet !== "all") params.set("fullSet", filters.fullSet);
  if (filters.box !== "all") params.set("box", filters.box);
  if (filters.papers !== "all") params.set("papers", filters.papers);
  if (filters.movement !== "all") params.set("movement", filters.movement);
  if (filters.caseSize !== "all") params.set("caseSize", filters.caseSize);
  if (filters.caseMaterial !== "all") params.set("caseMaterial", filters.caseMaterial);
  if (filters.braceletMaterial !== "all") params.set("braceletMaterial", filters.braceletMaterial);
  if (filters.dialColor !== "all") params.set("dialColor", filters.dialColor);
  if (filters.type !== "all") params.set("type", filters.type);
  if (filters.era !== "all") params.set("era", filters.era);
  if (filters.limitedEdition !== "all") params.set("limitedEdition", filters.limitedEdition);
  if (filters.provenance !== "all") params.set("provenance", filters.provenance);
  if (sort !== "newest") params.set("sort", sort);
  const next = params.toString();
  return next ? `?${next}` : "";
}
