"use client";
import { useState } from "react";
import RatingStars from "./RatingStars";
import { Review } from "@/types/casino";

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (review: Omit<Review, "id" | "date">) => void;
}

export default function ReviewFormModal({ isOpen, onClose, onSubmit }: ReviewFormModalProps) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (rating === 0) { setError("Please select a rating."); return; }
    if (text.trim().length < 10) { setError("Review must be at least 10 characters."); return; }
    onSubmit({ reviewerName: name.trim(), rating, text: text.trim() });
    setRating(0); setText(""); setName(""); setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.8)" }}>
      <div className="w-full max-w-md rounded-2xl border border-gray-700 p-6" style={{ backgroundColor: "#0d1628" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Write a Review</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 rounded-lg text-sm text-white border border-gray-700 focus:outline-none focus:border-yellow-500"
              style={{ backgroundColor: "#111827" }}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Rating</label>
            <RatingStars rating={rating} size="lg" interactive onRate={setRating} />
            {rating > 0 && <p className="text-yellow-400 text-xs mt-1">{["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}</p>}
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Your Review</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Share your experience..."
              rows={4}
              className="w-full px-3 py-2 rounded-lg text-sm text-white border border-gray-700 focus:outline-none focus:border-yellow-500 resize-none"
              style={{ backgroundColor: "#111827" }}
            />
            <p className="text-gray-500 text-xs mt-1">{text.length} characters</p>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2 rounded-lg text-sm font-medium border border-gray-700 text-gray-400 hover:border-gray-600 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-2 rounded-lg text-sm font-semibold transition-colors" style={{ backgroundColor: "#d4af37", color: "#0f172a" }}>
              Submit Review
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">Must be 21+ to visit casinos. Please gamble responsibly.</p>
      </div>
    </div>
  );
}
