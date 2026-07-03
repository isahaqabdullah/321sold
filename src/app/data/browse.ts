import type { BrowseFilters, BrowseSort, Category } from "../router";
import type { Listing } from "./listings";

export type FilterOption = {
  value: string;
  label: string;
};

export type BrowseFilterOptions = {
  brand: FilterOption[];
  model: FilterOption[];
  condition: FilterOption[];
  location: FilterOption[];
  transmission: FilterOption[];
  bodyStyle: FilterOption[];
  fuelType: FilterOption[];
  sellerType: FilterOption[];
  partCategory: FilterOption[];
  fitsVehicle: FilterOption[];
  oemType: FilterOption[];
  material: FilterOption[];
  position: FilterOption[];
  fulfillment: FilterOption[];
  reference: FilterOption[];
  movement: FilterOption[];
  caseSize: FilterOption[];
  caseMaterial: FilterOption[];
  braceletMaterial: FilterOption[];
  dialColor: FilterOption[];
  type: FilterOption[];
  era: FilterOption[];
  provenance: FilterOption[];
};

const allOption = { value: "all", label: "All" };

const uniqueOptions = (values: Array<string | undefined>): FilterOption[] => {
  const unique = Array.from(new Set(values.filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b));
  return [allOption, ...unique.map((value) => ({ value, label: value }))];
};

const listingBrand = (item: Listing) => item.brand ?? item.title.split(" ")[0];

const booleanOptions: FilterOption[] = [
  allOption,
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const sortLabels: Record<BrowseSort, string> = {
  newest: "Newest",
  "price-low": "Price low",
  "price-high": "Price high",
  "mileage-low": "Lowest km",
  "most-saved": "Most saved",
};

export const priceBands: FilterOption[] = [
  allOption,
  { value: "under-50000", label: "Under AED 50k" },
  { value: "50000-200000", label: "AED 50k-200k" },
  { value: "200000-600000", label: "AED 200k-600k" },
  { value: "over-600000", label: "Over AED 600k" },
];

export const mileageBands: FilterOption[] = [
  allOption,
  { value: "under-10000", label: "Under 10k km" },
  { value: "under-50000", label: "Under 50k km" },
  { value: "under-100000", label: "Under 100k km" },
];

export const yearBands: FilterOption[] = [
  allOption,
  { value: "2020-plus", label: "2020+" },
  { value: "2010-2019", label: "2010-2019" },
  { value: "2000-2009", label: "2000-2009" },
  { value: "pre-2000", label: "Pre-2000" },
];

export const sortOptions: FilterOption[] = Object.entries(sortLabels).map(([value, label]) => ({ value, label }));
export const yesNoOptions = booleanOptions;

export function getBrowseFilterOptions(items: Listing[], filters?: Pick<BrowseFilters, "brand">): BrowseFilterOptions {
  const modelItems = filters?.brand && filters.brand !== "all"
    ? items.filter((item) => listingBrand(item) === filters.brand)
    : items;

  return {
    brand: uniqueOptions(items.map(listingBrand)),
    model: uniqueOptions(modelItems.map((item) => item.model)),
    condition: uniqueOptions(items.map((item) => item.condition)),
    location: uniqueOptions(items.map((item) => item.location)),
    transmission: uniqueOptions(items.map((item) => item.transmission)),
    bodyStyle: uniqueOptions(items.map((item) => item.bodyStyle)),
    fuelType: uniqueOptions(items.map((item) => item.fuelType)),
    sellerType: uniqueOptions(items.map((item) => formatSellerType(item.sellerType))),
    partCategory: uniqueOptions(items.map((item) => item.partCategory)),
    fitsVehicle: uniqueOptions(items.map((item) => item.fitsVehicle ?? item.fits)),
    oemType: uniqueOptions(items.map((item) => formatOemType(item.oemType))),
    material: uniqueOptions(items.map((item) => item.material)),
    position: uniqueOptions(items.map((item) => item.position)),
    fulfillment: uniqueOptions(items.map((item) => formatFulfillment(item.fulfillment))),
    reference: uniqueOptions(items.map((item) => item.reference)),
    movement: uniqueOptions(items.map((item) => item.movement)),
    caseSize: uniqueOptions(items.map((item) => item.caseSize)),
    caseMaterial: uniqueOptions(items.map((item) => item.caseMaterial)),
    braceletMaterial: uniqueOptions(items.map((item) => item.braceletMaterial)),
    dialColor: uniqueOptions(items.map((item) => item.dialColor)),
    type: uniqueOptions(items.map((item) => item.type)),
    era: uniqueOptions(items.map((item) => item.era)),
    provenance: uniqueOptions(items.map((item) => item.provenance)),
  };
}

export function hasActiveFilters(filters: BrowseFilters) {
  return Object.entries(filters).some(([key, value]) => key === "query" ? value.trim().length > 0 : value !== "all");
}

export function filterAndSortListings({
  items,
  category,
  filters,
  sort,
}: {
  items: Listing[];
  category?: Category;
  filters: BrowseFilters;
  sort: BrowseSort;
}) {
  const query = filters.query.trim().toLowerCase();
  const scoped = category ? items.filter((item) => item.category === category) : items;

  const filtered = scoped.filter((item) => {
    const brand = listingBrand(item);
    const searchText = [
      item.title,
      item.subtitle,
      item.description,
      item.brand,
      item.model,
      item.condition,
      item.fits,
      item.fitsVehicle,
      item.partCategory,
      item.reference,
      item.type,
      item.provenance,
      item.location,
      item.seller.name,
      item.transmission,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (query && !searchText.includes(query)) return false;
    if (filters.brand !== "all" && brand !== filters.brand) return false;
    if (filters.model !== "all" && item.model !== filters.model) return false;
    if (filters.condition !== "all" && item.condition !== filters.condition) return false;
    if (filters.location !== "all" && item.location !== filters.location) return false;
    if (filters.transmission !== "all" && item.transmission !== filters.transmission) return false;
    if (filters.bodyStyle !== "all" && item.bodyStyle !== filters.bodyStyle) return false;
    if (filters.fuelType !== "all" && item.fuelType !== filters.fuelType) return false;
    if (filters.sellerType !== "all" && formatSellerType(item.sellerType) !== filters.sellerType) return false;
    if (filters.partCategory !== "all" && item.partCategory !== filters.partCategory) return false;
    if (filters.fitsVehicle !== "all" && (item.fitsVehicle ?? item.fits) !== filters.fitsVehicle) return false;
    if (filters.oemType !== "all" && formatOemType(item.oemType) !== filters.oemType) return false;
    if (filters.material !== "all" && item.material !== filters.material) return false;
    if (filters.position !== "all" && item.position !== filters.position) return false;
    if (filters.fulfillment !== "all" && formatFulfillment(item.fulfillment) !== filters.fulfillment) return false;
    if (filters.reference !== "all" && item.reference !== filters.reference) return false;
    if (filters.fullSet !== "all" && !matchesBoolean(item.fullSet, filters.fullSet)) return false;
    if (filters.box !== "all" && !matchesBoolean(item.box, filters.box)) return false;
    if (filters.papers !== "all" && !matchesBoolean(item.papers, filters.papers)) return false;
    if (filters.movement !== "all" && item.movement !== filters.movement) return false;
    if (filters.caseSize !== "all" && item.caseSize !== filters.caseSize) return false;
    if (filters.caseMaterial !== "all" && item.caseMaterial !== filters.caseMaterial) return false;
    if (filters.braceletMaterial !== "all" && item.braceletMaterial !== filters.braceletMaterial) return false;
    if (filters.dialColor !== "all" && item.dialColor !== filters.dialColor) return false;
    if (filters.type !== "all" && item.type !== filters.type) return false;
    if (filters.era !== "all" && item.era !== filters.era) return false;
    if (filters.limitedEdition !== "all" && !matchesBoolean(item.limitedEdition, filters.limitedEdition)) return false;
    if (filters.provenance !== "all" && item.provenance !== filters.provenance) return false;
    if (!matchesPriceBand(item.price, filters.priceBand)) return false;
    if (!matchesYearBand(item.year, filters.yearBand)) return false;
    if (!matchesMileageBand(item.mileageKm, filters.mileageBand)) return false;
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "mileage-low") return (a.mileageKm ?? Number.MAX_SAFE_INTEGER) - (b.mileageKm ?? Number.MAX_SAFE_INTEGER);
    if (sort === "most-saved") return (b.saves ?? 0) - (a.saves ?? 0);
    return 0;
  });
}

function matchesPriceBand(price: number, band: string) {
  if (band === "under-50000") return price < 50000;
  if (band === "50000-200000") return price >= 50000 && price <= 200000;
  if (band === "200000-600000") return price >= 200000 && price <= 600000;
  if (band === "over-600000") return price > 600000;
  return true;
}

function matchesYearBand(year: number | undefined, band: string) {
  if (band === "all") return true;
  if (!year) return false;
  if (band === "2020-plus") return year >= 2020;
  if (band === "2010-2019") return year >= 2010 && year <= 2019;
  if (band === "2000-2009") return year >= 2000 && year <= 2009;
  if (band === "pre-2000") return year < 2000;
  return true;
}

function matchesMileageBand(mileageKm: number | undefined, band: string) {
  if (band === "all") return true;
  if (!mileageKm) return false;
  if (band === "under-10000") return mileageKm < 10000;
  if (band === "under-50000") return mileageKm < 50000;
  if (band === "under-100000") return mileageKm < 100000;
  return true;
}

function matchesBoolean(value: boolean | undefined, filter: string) {
  if (filter === "yes") return value === true;
  if (filter === "no") return value !== true;
  return true;
}

function formatSellerType(value: Listing["sellerType"]) {
  if (value === "dealer") return "Dealer";
  if (value === "private") return "Private";
  return undefined;
}

function formatOemType(value: Listing["oemType"]) {
  if (value === "oem") return "OEM";
  if (value === "aftermarket") return "Aftermarket";
  return undefined;
}

function formatFulfillment(value: Listing["fulfillment"]) {
  if (value === "shipping") return "Shipping";
  if (value === "pickup") return "Pickup";
  if (value === "shipping-pickup") return "Shipping or pickup";
  return undefined;
}
