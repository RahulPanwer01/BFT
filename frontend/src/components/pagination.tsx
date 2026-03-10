export function Pagination({ page = 1, totalPages = 1 }: { page?: number; totalPages?: number }) {
  return (
    <div className="flex items-center gap-3">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((value) => (
        <span
          key={value}
          className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${
            value === page ? "bg-ink text-sand" : "bg-white text-ink"
          }`}
        >
          {value}
        </span>
      ))}
    </div>
  );
}
