import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { BrowseFilters, BrowseSort, Category } from "../../router";
import {
  BrowseFilterOptions,
  mileageBands,
  priceBands,
  sortLabels,
  sortOptions,
  yearBands,
  yesNoOptions,
} from "../../data/browse";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

type FilterBarProps = {
  category?: Category;
  filters: BrowseFilters;
  sort: BrowseSort;
  options: BrowseFilterOptions;
  hasActiveFilters: boolean;
  onFiltersChange: (filters: BrowseFilters) => void;
  onSortChange: (sort: BrowseSort) => void;
  onClear: () => void;
};

type SelectField = {
  key: keyof BrowseFilters;
  label: string;
  options: { value: string; label: string }[];
};

export function FilterBar(props: FilterBarProps) {
  const visible = getVisibleFields(props.category, props.options);
  const more = getMoreFields(props.category, props.options);
  useValidModelFilter(props);

  return (
    <div className="rounded-2xl border border-border bg-background p-2">
      <div className="grid gap-2 md:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
        {visible.map((field) => (
          <FilterSelect
            key={field.key}
            label={field.label}
            value={props.filters[field.key]}
            options={field.options}
            onValueChange={(value) => props.onFiltersChange(nextFiltersForChange(props.filters, field.key, value))}
          />
        ))}
        <MoreFilters {...props} fields={more} />
      </div>
      <FilterMeta hasActiveFilters={props.hasActiveFilters} onClear={props.onClear} />
    </div>
  );
}

export function MobileFilterButton(props: FilterBarProps) {
  const visible = getVisibleFields(props.category, props.options);
  const more = getMoreFields(props.category, props.options);
  const fields = [...visible, ...more];
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-2 rounded-2xl border border-border bg-background p-2">
      <SearchField filters={props.filters} onFiltersChange={props.onFiltersChange} />
      <div className="grid grid-cols-[1fr_1fr] gap-2">
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          className="flex items-center justify-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-3"
          style={{ fontSize: "0.875rem" }}
        >
          <SlidersHorizontal className="size-4" />
          Filter
        </button>
        <FilterSelect
          label={`Sort: ${sortLabels[props.sort]}`}
          value={props.sort}
          options={sortOptions}
          onValueChange={(value) => props.onSortChange(value as BrowseSort)}
        />
      </div>
      {open ? (
        <div className="grid gap-2 rounded-2xl border border-border bg-background p-2">
          {fields.map((field) => (
            <FilterSelect
              key={field.key}
              label={field.label}
              value={props.filters[field.key]}
              options={field.options}
              onValueChange={(value) => props.onFiltersChange(nextFiltersForChange(props.filters, field.key, value))}
            />
          ))}
          {props.hasActiveFilters && (
            <Button variant="outline" className="h-10 rounded-full border-border bg-background" onClick={props.onClear}>
              <X className="size-4" />
              Clear filters
            </Button>
          )}
        </div>
      ) : null}
      <FilterMeta hasActiveFilters={props.hasActiveFilters} onClear={props.onClear} compact />
    </div>
  );
}

function MoreFilters(props: FilterBarProps & { fields: SelectField[] }) {
  return (
    <details className="relative">
      <summary className="flex h-10 cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-border bg-muted/60 px-4" style={{ fontSize: "0.8125rem" }}>
        <SlidersHorizontal className="size-3.5" />
        More filters
      </summary>
      <div className="absolute right-0 top-12 z-30 grid w-[min(760px,calc(100vw-3rem))] gap-2 rounded-2xl border border-border bg-background p-3 shadow-[0_18px_60px_rgba(0,0,0,0.12)] md:grid-cols-3">
        <FilterSelect
          label="Sort"
          value={props.sort}
          options={sortOptions}
          onValueChange={(value) => props.onSortChange(value as BrowseSort)}
        />
        {props.fields.map((field) => (
          <FilterSelect
            key={field.key}
            label={field.label}
            value={props.filters[field.key]}
            options={field.options}
            onValueChange={(value) => props.onFiltersChange(nextFiltersForChange(props.filters, field.key, value))}
          />
        ))}
        {props.hasActiveFilters && (
          <Button variant="outline" className="h-10 rounded-full border-border bg-background" onClick={props.onClear}>
            <X className="size-4" />
            Clear filters
          </Button>
        )}
      </div>
    </details>
  );
}

function nextFiltersForChange(filters: BrowseFilters, key: keyof BrowseFilters, value: string): BrowseFilters {
  const next: BrowseFilters = { ...filters, [key]: value };
  if (key === "brand" && value !== filters.brand) next.model = "all";
  return next;
}

function useValidModelFilter({ filters, options, onFiltersChange }: FilterBarProps) {
  useEffect(() => {
    if (filters.model === "all") return;
    if (options.model.some((option) => option.value === filters.model)) return;
    onFiltersChange({ ...filters, model: "all" });
  }, [filters, onFiltersChange, options.model]);
}

function SearchField({
  filters,
  onFiltersChange,
}: {
  filters: BrowseFilters;
  onFiltersChange: (filters: BrowseFilters) => void;
}) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={filters.query}
        onChange={(event) => onFiltersChange({ ...filters, query: event.target.value })}
        placeholder="Search listings"
        className="h-10 rounded-full bg-muted/60 pl-11"
      />
    </div>
  );
}

function FilterMeta({
  hasActiveFilters,
  onClear,
  compact = false,
}: {
  hasActiveFilters: boolean;
  onClear: () => void;
  compact?: boolean;
}) {
  if (!hasActiveFilters) return null;

  return (
    <div className={"flex justify-end px-2 text-muted-foreground " + (compact ? "pt-1" : "pt-2")} style={{ fontSize: "0.8125rem" }}>
      <button onClick={onClear} className="inline-flex items-center gap-1 hover:text-foreground">
        <X className="size-3.5" />
        Clear
      </button>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onValueChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onValueChange: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="h-10 rounded-full border-border bg-muted/60 px-4">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.value === "all" ? label : option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function getVisibleFields(category: Category | undefined, options: BrowseFilterOptions): SelectField[] {
  return [
    { key: "brand", label: "Make", options: options.brand },
    { key: "model", label: "Model", options: options.model },
    { key: "yearBand", label: "Year", options: yearBands },
    { key: "priceBand", label: "Price", options: priceBands },
  ];
}

function getMoreFields(category: Category | undefined, options: BrowseFilterOptions): SelectField[] {
  if (category === "parts") {
    return [
      { key: "fitsVehicle", label: "Fits vehicle", options: options.fitsVehicle },
      { key: "partCategory", label: "Part category", options: options.partCategory },
      { key: "condition", label: "Condition", options: options.condition },
      { key: "oemType", label: "OEM/Aftermarket", options: options.oemType },
      { key: "material", label: "Material", options: options.material },
      { key: "position", label: "Position/side", options: options.position },
      { key: "location", label: "Location", options: options.location },
      { key: "fulfillment", label: "Shipping or pickup", options: options.fulfillment },
    ];
  }
  if (category === "watches") {
    return [
      { key: "reference", label: "Reference", options: options.reference },
      { key: "fullSet", label: "Full set", options: yesNoOptions },
      { key: "box", label: "Box", options: yesNoOptions },
      { key: "papers", label: "Papers", options: yesNoOptions },
      { key: "movement", label: "Movement", options: options.movement },
      { key: "caseSize", label: "Case size", options: options.caseSize },
      { key: "caseMaterial", label: "Case material", options: options.caseMaterial },
      { key: "braceletMaterial", label: "Bracelet material", options: options.braceletMaterial },
      { key: "dialColor", label: "Dial color", options: options.dialColor },
      { key: "location", label: "Location", options: options.location },
    ];
  }
  if (category === "cool-stuff") {
    return [
      { key: "type", label: "Type", options: options.type },
      { key: "condition", label: "Condition", options: options.condition },
      { key: "era", label: "Era/year", options: options.era },
      { key: "material", label: "Material", options: options.material },
      { key: "limitedEdition", label: "Limited edition", options: yesNoOptions },
      { key: "provenance", label: "Provenance", options: options.provenance },
      { key: "location", label: "Location", options: options.location },
      { key: "fulfillment", label: "Shipping or pickup", options: options.fulfillment },
    ];
  }
  return [
    { key: "mileageBand", label: "Mileage km", options: mileageBands },
    { key: "transmission", label: "Transmission", options: options.transmission },
    { key: "bodyStyle", label: "Body style", options: options.bodyStyle },
    { key: "fuelType", label: "Fuel type", options: options.fuelType },
    { key: "sellerType", label: "Seller type", options: options.sellerType },
  ];
}
