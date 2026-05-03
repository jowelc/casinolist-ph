export interface OnlineCasino {
  id: string;
  rank: number;
  name: string;
  slug: string;
  rating: number;
  ratingLabel: string;
  bonus: string;
  bonusType: string;
  promoCode?: string;
  features: string[];
  playUrl: string;
  reviewUrl: string;
  badge?: string;
  logoUrl?: string;
  /** Banner/cover image shown at the top of each card */
  imageUrl: string;
  /** Two hex colours used for the logo container gradient and fallback bg */
  brandColors: [string, string];
}

export const onlineCasinos: OnlineCasino[] = [
  {
    id: "oc1",
    rank: 1,
    name: "1Win",
    slug: "1win",
    rating: 9.9,
    ratingLabel: "Excellent",
    bonus: "100% on the first deposit + 100 Free Spins",
    bonusType: "Deposit Bonus",
    features: ["Tournaments", "Crypto", "Sportsbook", "Progressive", "Live Casino", "Great Promos", "Live Sport"],
    playUrl: "#",
    reviewUrl: "#",
    badge: "Top Rated",
    logoUrl: "https://logo.clearbit.com/1win.com",
    imageUrl: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800&q=80",
    brandColors: ["#1652dd", "#0b3da8"],
  },
  {
    id: "oc2",
    rank: 2,
    name: "Melbet",
    slug: "melbet",
    rating: 9.9,
    ratingLabel: "Excellent",
    bonus: "Welcome package up to €1,800 + 290 Free Spins",
    bonusType: "Deposit Bonus",
    promoCode: "TRAVELBOOK",
    features: ["Tournaments", "Crypto", "Sportsbook", "Progressive", "Live Casino", "Great Promos", "Live Sport"],
    playUrl: "#",
    reviewUrl: "#",
    badge: "Promo Code",
    logoUrl: "https://logo.clearbit.com/melbet.com",
    imageUrl: "https://images.unsplash.com/photo-1541278107931-e006523892df?w=800&q=80",
    brandColors: ["#e63500", "#b52a00"],
  },
  {
    id: "oc3",
    rank: 3,
    name: "BK8",
    slug: "bk8",
    rating: 9.8,
    ratingLabel: "Excellent",
    bonus: "288% Welcome Bonus up to ₱28,880",
    bonusType: "Deposit Bonus",
    features: ["Tournaments", "Crypto", "Sportsbook", "Progressive", "Live Casino", "Great Promos", "Live Sport"],
    playUrl: "#",
    reviewUrl: "#",
    logoUrl: "https://logo.clearbit.com/bk8.com",
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    brandColors: ["#00a36e", "#007a52"],
  },
  {
    id: "oc4",
    rank: 4,
    name: "1xBet",
    slug: "1xbet",
    rating: 9.8,
    ratingLabel: "Excellent",
    bonus: "Welcome Package up to ₱95,000 + 150 Free Spins",
    bonusType: "Deposit Bonus",
    features: ["Tournaments", "Crypto", "Sportsbook", "Progressive", "Live Casino", "Great Promos", "Live Sport"],
    playUrl: "#",
    reviewUrl: "#",
    logoUrl: "https://logo.clearbit.com/1xbet.com",
    imageUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    brandColors: ["#f97316", "#c2410c"],
  },
  {
    id: "oc5",
    rank: 5,
    name: "BET88",
    slug: "bet88",
    rating: 9.2,
    ratingLabel: "Very Good",
    bonus: "100% Bonus + 300 Free Spins",
    bonusType: "Deposit Bonus",
    features: ["Tournaments", "Crypto", "Live Casino", "Great Promos"],
    playUrl: "#",
    reviewUrl: "#",
    logoUrl: "https://logo.clearbit.com/bet88.ph",
    imageUrl: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=800&q=80",
    brandColors: ["#7c3aed", "#5b21b6"],
  },
  {
    id: "oc6",
    rank: 6,
    name: "BC.Game",
    slug: "bcgames",
    rating: 9.9,
    ratingLabel: "Excellent",
    bonus: "180% Bonus up to 20,000 BCD (Min. deposit $10)",
    bonusType: "Deposit Bonus",
    features: ["Tournaments", "Crypto", "Sportsbook", "Progressive", "Live Casino", "Great Promos", "Live Sport"],
    playUrl: "#",
    reviewUrl: "#",
    badge: "Crypto Friendly",
    logoUrl: "https://logo.clearbit.com/bc.game",
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    brandColors: ["#2563eb", "#1e40af"],
  },
];
