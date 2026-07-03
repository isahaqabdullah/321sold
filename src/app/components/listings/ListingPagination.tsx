import { useLocation } from "react-router";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../ui/pagination";

export const LISTINGS_PER_PAGE = 30;

export function pageItems<T>(items: T[], page: number, perPage = LISTINGS_PER_PAGE) {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

export function clampPage(page: number, totalItems: number, perPage = LISTINGS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  return Math.min(Math.max(1, page), totalPages);
}

export function ListingPagination({
  currentPage,
  totalItems,
  perPage = LISTINGS_PER_PAGE,
}: {
  currentPage: number;
  totalItems: number;
  perPage?: number;
}) {
  const location = useLocation();
  const totalPages = Math.ceil(totalItems / perPage);
  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(currentPage, totalPages);

  const pageHref = (page: number) => {
    const params = new URLSearchParams(location.search);
    if (page <= 1) params.delete("page");
    else params.set("page", String(page));
    const search = params.toString();
    return `${location.pathname}${search ? `?${search}` : ""}`;
  };

  return (
    <Pagination className="mt-12">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={pageHref(Math.max(1, currentPage - 1))}
            aria-disabled={currentPage === 1}
            className={currentPage === 1 ? "pointer-events-none opacity-40" : undefined}
          />
        </PaginationItem>
        {visiblePages.map((page, index) =>
          page === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink href={pageHref(page)} isActive={page === currentPage}>
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext
            href={pageHref(Math.min(totalPages, currentPage + 1))}
            aria-disabled={currentPage === totalPages}
            className={currentPage === totalPages ? "pointer-events-none opacity-40" : undefined}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function getVisiblePages(currentPage: number, totalPages: number): Array<number | "ellipsis"> {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);

  const pages = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);
  const sorted = Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  return sorted.flatMap((page, index) => {
    const previous = sorted[index - 1];
    if (previous && page - previous > 1) return ["ellipsis" as const, page];
    return [page];
  });
}
