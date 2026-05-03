import { Casino, FilterState } from "@/types/casino";

export function filterCasinos(casinos: Casino[], filters: FilterState): Casino[] {
  return casinos.filter((casino) => {
    const search = filters.search.toLowerCase();
    if (search) {
      const searchable = [
        casino.name,
        casino.city,
        casino.region,
        casino.shortDescription,
        ...casino.amenities,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(search)) return false;
    }
    if (filters.region && casino.region !== filters.region) return false;
    if (filters.casinoType && casino.casinoType !== filters.casinoType) return false;
    if (filters.minRating && casino.rating < filters.minRating) return false;
    if (filters.amenities.length > 0) {
      const hasAll = filters.amenities.every((a) => casino.amenities.includes(a));
      if (!hasAll) return false;
    }
    return true;
  });
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
