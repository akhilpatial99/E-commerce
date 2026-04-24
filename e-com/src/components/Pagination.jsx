import React from "react";

const getPages = (current, total) => {
  const pages = []; // ✅ variable name fixed (was "page" before)

  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, "...", total);
    } else if (current >= total - 2) {
      pages.push(1, "...", total - 2, total - 1, total);
    } else {
      pages.push(1, "...", current - 1, current, current + 1, "...", total);
    }
  }

  return pages;
};

const Pagination = ({ page, pageHandler, dynamicPage }) => {
  const pages = getPages(page, dynamicPage); // ✅ get page numbers

  return (
    <div className="mt-10 space-x-3 flex justify-center items-center">
      {/* Prev Button */}
      <button
        onClick={() => pageHandler(page - 1)}
        disabled={page === 1}
        className={`${
          page === 1 ? "bg-red-300" : "bg-red-500 hover:bg-red-600"
        } text-white px-3 py-1 rounded-md transition-all duration-300`}
      >
        Prev
      </button>

      {/* Page Numbers */}
      {pages.map((item, index) => (
        <span
          key={index}
          onClick={() => typeof item === "number" && pageHandler(item)}
          className={`cursor-pointer px-3 py-1 rounded-md transition-all duration-300 ${
            item === page
              ? "bg-red-500 text-white font-semibold"
              : "hover:text-red-500"
          }`}
        >
          {item}
        </span>
      ))}

      {/* Next Button */}
      <button
        onClick={() => pageHandler(page + 1)}
        disabled={page === dynamicPage}
        className={`${
          page === dynamicPage ? "bg-red-300" : "bg-red-500 hover:bg-red-600"
        } text-white px-3 py-1 rounded-md transition-all duration-300`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
