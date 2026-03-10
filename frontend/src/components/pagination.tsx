export function Pagination({ page = 1, totalPages = 1 }: { page?: number; totalPages?: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((value) => (
        <span
          key={value}
          className={`grid h-10 w-10 place-items-center border text-sm font-bold ${
            value === page ? "border-[#4A2236] bg-[#4A2236] text-white" : "border-slate-300 bg-white text-ink"
          }`}
        >
          {value}
        </span>
      ))}
    </div>
  );
}
