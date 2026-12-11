import type { Review } from "../types";
import { formatDate, getAverageRating, toStars } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
};

function ReviewList({ reviews }: ReviewListProps) {
  const average = getAverageRating(reviews);

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h2 className="text-2xl font-bold">관람객 리뷰</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* 평균 평점 */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-linear-to-br from-amber-500/20 to-orange-600/10 p-8 ring-1 ring-amber-400/30">
          <p className="text-sm text-slate-300">평균 평점</p>
          <p className="mt-2 text-6xl font-extrabold text-amber-400">
            {average.toFixed(1)}
          </p>
          <p className="mt-2 text-xl tracking-widest text-amber-400">
            {toStars(average)}
          </p>
          <p className="mt-3 text-sm text-slate-400">
            리뷰 {reviews.length}개 기준
          </p>
        </div>

        {/* 리뷰 카드 목록 */}
        {reviews.length === 0 ? (
          <p className="text-slate-400">아직 리뷰가 없습니다</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl bg-white/5 p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-amber-400">
                    {toStars(review.rating)}
                  </p>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {review.content}
                </p>
                <div className="mt-4 flex justify-between text-xs text-slate-500">
                  <span>{formatDate(review.createdAt)}</span>
                  <span>👍 {review.likes}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ReviewList;
