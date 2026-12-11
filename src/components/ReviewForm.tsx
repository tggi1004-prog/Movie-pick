import { useState } from "react";
import type { ReviewInput } from "../types";

type ReviewFormProps = {
  onAdd: (input: ReviewInput) => void;
};

function ReviewForm({ onAdd }: ReviewFormProps) {
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); // 새로고침 막기
    if (author.trim() === "" || content.trim() === "") {
      setError("닉네임과 내용을 모두 입력해 주세요");
      return; // 여기서 멈춤
    }
    onAdd({ author, rating, content });
    setAuthor(""); // 폼 초기화
    setRating(5);
    setContent("");
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 flex flex-col gap-3 rounded-2xl bg-white/5 p-5"
    >
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="닉네임"
        className="rounded-lg bg-slate-900 px-3 py-2"
      />
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="rounded-lg bg-slate-900 px-3 py-2"
      >
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {"★".repeat(n)} ({n}점)
          </option>
        ))}
      </select>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="리뷰 내용"
        rows={3}
        className="rounded-lg bg-slate-900 px-3 py-2"
      />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button
        type="submit"
        className="self-end rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-black"
      >
        등록
      </button>
    </form>
  );
}

export default ReviewForm;
