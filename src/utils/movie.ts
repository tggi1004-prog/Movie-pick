import type { Review } from "../types";

/** 리뷰 평균 평점 (소수점 첫째 자리) */
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}

/** 128 → "2시간 8분" */
export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return hours > 0 ? `${hours}시간 ${rest}분` : `${rest}분`;
}

/** "2026-11-25" → "2026.11.25" */
export function formatDate(date: string): string {
  return date.replaceAll("-", ".");
}

/** 4 → "★★★★☆" */
export function toStars(rating: number): string {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}
