import { Search } from "lucide-react";
import { Link } from "react-router";
import { useNav, Category, categoryLabel, categoryPath } from "../../router";
import { Input } from "../ui/input";

const items: Category[] = ["cars", "parts", "cool-stuff", "watches"];

export function CategoryNav() {
  const { route, browseFilters, setBrowseFilters } = useNav();
  const active = route.name === "category" ? route.category : null;
  const search = browseFilters.query.trim() ? `?q=${encodeURIComponent(browseFilters.query.trim())}` : "";
  const updateQuery = (query: string) => {
    setBrowseFilters({ ...browseFilters, query }, route.name === "home" || route.name === "category" ? undefined : "/");
  };

  return (
    <nav className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 py-3 sm:px-5 md:flex-row md:items-center md:gap-4 md:px-10">
        <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:-mx-5 sm:px-5 md:mx-0 md:shrink-0 md:px-0 md:pb-0">
          <Link
            to={`/${search}`}
            className={
              "shrink-0 rounded-full px-4 py-1.5 transition " +
              (route.name === "home" ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")
            }
            style={{ fontSize: "0.875rem" }}
          >
            All
          </Link>
          {items.map((c) => {
            const isActive = active === c;
            return (
              <Link
                key={c}
                to={`${categoryPath(c)}${search}`}
                className={
                  "shrink-0 rounded-full px-4 py-1.5 transition " +
                  (isActive ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground")
                }
                style={{ fontSize: "0.875rem" }}
              >
                {categoryLabel(c)}
              </Link>
            );
          })}
        </div>

        <div className="relative w-full md:min-w-72 md:flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={browseFilters.query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Search cars, parts, watches..."
            className="h-10 w-full rounded-full border-border bg-muted/60 pl-11 pr-4 focus-visible:bg-background"
          />
        </div>

      </div>
    </nav>
  );
}
