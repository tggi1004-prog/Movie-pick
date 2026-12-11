type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="영화 제목 검색"
      className="w-full rounded-xl bg-slate-900 px-4 py-3 text-white"
    />
  );
}

export default SearchBar;
