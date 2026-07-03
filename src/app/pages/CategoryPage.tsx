import { Category, categoryLabel, useNav } from "../router";
import { filterAndSortListings, getBrowseFilterOptions, hasActiveFilters } from "../data/browse";
import { Section } from "../components/common/Section";
import { PageHeader } from "../components/common/PageHeader";
import { EmptyState } from "../components/common/EmptyState";
import { ListingGrid } from "../components/listings/ListingCard";
import { FilterBar, MobileFilterButton } from "../components/listings/FilterBar";
import { Button } from "../components/ui/button";
import { Search } from "lucide-react";
import { useMarketplace } from "../marketplace-state";
import { useSearchParams } from "react-router";
import { clampPage, ListingPagination, pageItems } from "../components/listings/ListingPagination";

const subhead: Record<Category, string> = {
  cars: "Premium and enthusiast cars, hand-selected.",
  parts: "Rare and performance parts from trusted sellers.",
  watches: "Collectible watches with full provenance.",
  "cool-stuff": "Objects, books, and pieces worth owning.",
};

export function CategoryPage({ category }: { category: Category }) {
  const { activeListings } = useMarketplace();
  const items = activeListings.filter((item) => item.category === category);
  const { browseFilters, setBrowseFilters, browseSort, setBrowseSort, resetBrowseFilters } = useNav();
  const [searchParams] = useSearchParams();
  const filteredListings = filterAndSortListings({
    items: activeListings,
    category,
    filters: browseFilters,
    sort: browseSort,
  });
  const filterOptions = getBrowseFilterOptions(items, browseFilters);
  const activeFilterState = hasActiveFilters(browseFilters);
  const currentPage = clampPage(Number(searchParams.get("page") ?? 1) || 1, filteredListings.length);
  const visibleListings = pageItems(filteredListings, currentPage);

  return (
    <div className="pb-10">
      <PageHeader
        showBack
        title={categoryLabel(category)}
        description={subhead[category]}
        meta={
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            {filteredListings.length} of {items.length} listings
          </div>
        }
      />
      <Section className="mb-8">
        <div className="hidden md:block">
          <FilterBar
            category={category}
            filters={browseFilters}
            sort={browseSort}
            options={filterOptions}
            hasActiveFilters={activeFilterState}
            onFiltersChange={setBrowseFilters}
            onSortChange={setBrowseSort}
            onClear={resetBrowseFilters}
          />
        </div>
        <div className="md:hidden">
          <MobileFilterButton
            category={category}
            filters={browseFilters}
            sort={browseSort}
            options={filterOptions}
            hasActiveFilters={activeFilterState}
            onFiltersChange={setBrowseFilters}
            onSortChange={setBrowseSort}
            onClear={resetBrowseFilters}
          />
        </div>
      </Section>
      <Section>
        {filteredListings.length ? (
          <>
            <ListingGrid items={visibleListings} />
            <ListingPagination currentPage={currentPage} totalItems={filteredListings.length} />
          </>
        ) : (
          <EmptyState
            icon={<Search className="size-5 text-muted-foreground" />}
            title="No listings match those filters."
            description={`Clear filters or broaden your ${categoryLabel(category).toLowerCase()} search.`}
            action={
              <Button onClick={resetBrowseFilters} className="rounded-full bg-foreground text-background hover:bg-foreground/90">
                Clear filters
              </Button>
            }
          />
        )}
      </Section>
    </div>
  );
}
