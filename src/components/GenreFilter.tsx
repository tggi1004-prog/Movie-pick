import type { Genre } from "../types";

const GENRES: (Genre | "전체")[] = [
  "전체",
  "SF/판타지",
  "공포/스릴러",
  "애니메이션",
  "코미디",
  "액션",
  "드라마",
];

type GenreFilterProps = {
  selected: Genre | "전체";
  onSelect: (genre: Genre | "전체") => void;
};

function GenreFilter({ selected, onSelect }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {GENRES.map((g) => (
        <button
          key={g}
          onClick={() => onSelect(g)}
          className={
            selected === g
              ? "rounded-full bg-yellow-400 px-4 py-2 text-black"
              : "rounded-full bg-slate-800 px-4 py-2 text-white"
          }
        >
          {g}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
