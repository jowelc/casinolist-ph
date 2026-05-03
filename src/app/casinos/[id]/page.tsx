"use client";
import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import CasinoDetailsHeader from "@/components/CasinoDetailsHeader";
import MapEmbed from "@/components/MapEmbed";
import ReviewCard from "@/components/ReviewCard";
import ReviewFormModal from "@/components/ReviewFormModal";
import CasinoCard from "@/components/CasinoCard";
import ResponsibleGamingNotice from "@/components/ResponsibleGamingNotice";
import Footer from "@/components/Footer";
import RatingStars from "@/components/RatingStars";
import { getCasinoById, getSimilarCasinos } from "@/data/casinos";
import { Review } from "@/types/casino";
import { formatRating } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export default function CasinoDetailsPage({ params }: Props) {
  const { id } = use(params);
  const casino = getCasinoById(id);

  if (!casino) {
    notFound();
  }

  const similar = getSimilarCasinos(casino);

  const [reviews, setReviews] = useState<Review[]>(casino.reviews);
  const [modalOpen, setModalOpen] = useState(false);

  const handleNewReview = (review: Omit<Review, "id" | "date">) => {
    const newReview: Review = {
      ...review,
      id: `local-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : casino.rating;

  return (
    <div style={{ backgroundColor: "#080e1a", minHeight: "100vh" }}>
      <Navbar showSearch={false} />
      <CasinoDetailsHeader casino={casino} />

      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <section className="rounded-xl border border-gray-800 p-6" style={{ backgroundColor: "#0d1628" }}>
              <h2 className="text-lg font-bold text-white mb-3">About {casino.name}</h2>
              <p className="text-gray-300 leading-relaxed">{casino.fullDescription}</p>
            </section>

            {/* Map */}
            <section>
              <h2 className="text-lg font-bold text-white mb-3">Location</h2>
              <MapEmbed latitude={casino.latitude} longitude={casino.longitude} name={casino.name} />
              <p className="text-gray-400 text-sm mt-2 flex items-center gap-1">
                <span>📍</span> {casino.address}
              </p>
            </section>

            {/* Responsible gaming */}
            <ResponsibleGamingNotice variant="banner" />

            {/* Reviews */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Reviews</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <RatingStars rating={avgRating} size="sm" />
                    <span className="text-yellow-400 font-bold">{formatRating(avgRating)}</span>
                    <span className="text-gray-500 text-sm">({reviews.length} reviews)</span>
                  </div>
                </div>
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  style={{ backgroundColor: "#d4af37", color: "#0f172a" }}
                >
                  Write a Review
                </button>
              </div>

              {reviews.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-2xl mb-2">📝</p>
                  <p>No reviews yet. Be the first to review!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-xl border border-gray-800 p-5" style={{ backgroundColor: "#0d1628" }}>
              <h3 className="text-white font-bold mb-4">Casino Info</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="text-yellow-400 flex-shrink-0">🕐</span>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Hours</p>
                    <p className="text-gray-200">{casino.openingHours}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-400 flex-shrink-0">📞</span>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                    <p className="text-gray-200">{casino.phone}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-400 flex-shrink-0">🌐</span>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Website</p>
                    <a href={casino.website} target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:underline break-all">
                      {casino.website.replace("https://", "")}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-400 flex-shrink-0">📍</span>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Address</p>
                    <p className="text-gray-200">{casino.address}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-yellow-400 flex-shrink-0">🏷️</span>
                  <div>
                    <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Type</p>
                    <p className="text-gray-200">{casino.casinoType}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-yellow-600/30 p-4" style={{ backgroundColor: "rgba(212,175,55,0.05)" }}>
              <p className="text-yellow-400 text-xs font-semibold uppercase tracking-wide mb-1">⚠ Age Requirement</p>
              <p className="text-gray-300 text-sm">Must be <strong>21 years or older</strong> to enter casinos in the Philippines.</p>
            </div>
          </aside>
        </div>

        {/* Similar casinos */}
        {similar.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white mb-6">Similar Casinos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similar.map((c) => <CasinoCard key={c.id} casino={c} />)}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <ReviewFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleNewReview}
      />
    </div>
  );
}
