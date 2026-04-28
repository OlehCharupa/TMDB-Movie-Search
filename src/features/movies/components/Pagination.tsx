import React, { useMemo } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChange,
}) => {
  const pages = useMemo(() => {
  let start = Math.max(page - 2, 1);
  let end = start + 4;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(end - 4, 1);
  }

  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }

  return result;
  }, [page, totalPages]);
  
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-8">
      <button
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="px-3 py-2 bg-white rounded-lg shadow disabled:opacity-50 hover:text-purple-500 hover:scale-[1.05]"
      >
        <FaArrowLeft color="inherit" />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`
            px-3 py-2 rounded-lg shadow
            hover:scale-[1.05]
            ${p === page ? "bg-purple-600 text-white scale-[1.05]" : "bg-white"}
          `}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className="px-3 py-2 bg-white rounded-lg shadow disabled:opacity-50 hover:text-purple-500 hover:scale-[1.05]"
      >
        <FaArrowRight color="inherit" />
      </button>
    </div>
  );
};

export default Pagination;