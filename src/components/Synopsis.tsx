type SynopsisProps = {
  synopsis: string;
};

function Synopsis({ synopsis }: SynopsisProps) {
  return (
    <section id="synopsis" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h2 className="text-2xl font-bold">줄거리</h2>
      <p className="mt-4 max-w-3xl whitespace-pre-line leading-relaxed text-slate-300 md:text-lg md:leading-8">
        {synopsis}
      </p>
    </section>
  );
}

export default Synopsis;
