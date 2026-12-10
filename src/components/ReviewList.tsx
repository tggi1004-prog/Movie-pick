import type { Review } from "../types";
import { formatDate, getAverageRating, toStars } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
};

// 1차 미션 조건: 반복되는 카드는 map 없이 복사하여 직접 작성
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
        <div className="grid gap-4 md:grid-cols-3">
          {/* 리뷰 카드 1 */}
          <article className="flex flex-col rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{reviews[0].author}</p>
              <p className="text-sm text-amber-400">
                {toStars(reviews[0].rating)}
              </p>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
              {reviews[0].content}
            </p>
            <div className="mt-4 flex justify-between text-xs text-slate-500">
              <span>{formatDate(reviews[0].createdAt)}</span>
              <span>👍 {reviews[0].likes}</span>
            </div>
          </article>

          {/* 리뷰 카드 2 */}
          <article className="flex flex-col rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{reviews[1].author}</p>
              <p className="text-sm text-amber-400">
                {toStars(reviews[1].rating)}
              </p>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
              {reviews[1].content}
            </p>
            <div className="mt-4 flex justify-between text-xs text-slate-500">
              <span>{formatDate(reviews[1].createdAt)}</span>
              <span>👍 {reviews[1].likes}</span>
            </div>
          </article>

          {/* 리뷰 카드 3 */}
          <article className="flex flex-col rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{reviews[2].author}</p>
              <p className="text-sm text-amber-400">
                {toStars(reviews[2].rating)}
              </p>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
              {reviews[2].content}
            </p>
            <div className="mt-4 flex justify-between text-xs text-slate-500">
              <span>{formatDate(reviews[2].createdAt)}</span>
              <span>👍 {reviews[2].likes}</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ReviewList;
