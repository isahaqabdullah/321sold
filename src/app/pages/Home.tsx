import { collections } from "../data/listings";
import { filterAndSortListings, getBrowseFilterOptions, hasActiveFilters } from "../data/browse";
import { ListingGrid } from "../components/listings/ListingCard";
import { Section } from "../components/common/Section";
import { PageHeader } from "../components/common/PageHeader";
import { EmptyState } from "../components/common/EmptyState";
import { FilterBar, MobileFilterButton } from "../components/listings/FilterBar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useNav } from "../router";
import { Button } from "../components/ui/button";
import { Search } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { categoryPath } from "../router";
import { useMarketplace } from "../marketplace-state";
import { clampPage, ListingPagination, pageItems } from "../components/listings/ListingPagination";

export function Home() {
  const { browseFilters, setBrowseFilters, browseSort, setBrowseSort, resetBrowseFilters } = useNav();
  const { activeListings } = useMarketplace();
  const [searchParams] = useSearchParams();
  const filteredListings = filterAndSortListings({
    items: activeListings,
    filters: browseFilters,
    sort: browseSort,
  });
  const filterOptions = getBrowseFilterOptions(activeListings, browseFilters);
  const activeFilterState = hasActiveFilters(browseFilters);
  const currentPage = clampPage(Number(searchParams.get("page") ?? 1) || 1, filteredListings.length);
  const visibleListings = pageItems(filteredListings, currentPage);

  return (
    <div className="pb-10">
      <PageHeader
        title="Curated inventory"
        description="Premium cars, parts, watches, and automotive lifestyle pieces across the UAE."
        meta={
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            {filteredListings.length} of {activeListings.length} live listings
          </div>
        }
      />

      <Section className="mb-6">
        <div className="hidden md:block">
          <FilterBar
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
            description="Clear filters or try a broader search term."
            action={
              <Button onClick={resetBrowseFilters} className="rounded-full bg-foreground text-background hover:bg-foreground/90">
                Clear filters
              </Button>
            }
          />
        )}
      </Section>

      <Section title="Browse by focus" className="mt-24">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {collections.map((c) => (
            <Link
              key={c.id}
              to={categoryPath(c.category)}
              className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted text-left"
            >
              <ImageWithFallback
                src={c.image}
                alt={c.title}
                className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>{c.title}</div>
                <div className="mt-1 text-white/80" style={{ fontSize: "0.9375rem" }}>{c.subtitle}</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
