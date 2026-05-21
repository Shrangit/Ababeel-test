import React from 'react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange,
  limit,
  totalItems
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  console.log("inside pagaiantion" ,currentPage)

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const handlePageClick = (page) => {
    if (page !== currentPage) onPageChange(page);
  };

  // Calculate visible page numbers (max 3 pages)
  const getVisiblePages = () => {
    const maxVisible = 3;
    const visiblePages = [];

    // If totalPages is 3 or less, show all pages
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        visiblePages.push(i);
      }
      return visiblePages;
    }

    // Calculate the start page based on currentPage
    let start = Math.max(1, currentPage - 1); // Center currentPage when possible
    let end = Math.min(totalPages, start + maxVisible - 1);

    // Adjust start if near the end
    if (end === totalPages) {
      start = Math.max(1, totalPages - maxVisible + 1);
    }

    // Adjust start if currentPage is at the edge
    if (currentPage === 1) {
      start = 1;
      end = maxVisible;
    } else if (currentPage === totalPages) {
      start = totalPages - maxVisible + 1;
      end = totalPages;
    }

    for (let i = start; i <= end; i++) {
      visiblePages.push(i);
    }

    return visiblePages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="grid justify-end gap-1 mt-[60px]">
      <nav className="flex items-center gap-x-1" aria-label="Pagination">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className={`min-h-9.5 min-w-9.5 py-2 px-2.5 inline-flex justify-center 
              items-center gap-x-2 text-sm rounded-lg
              text-gray-800 bg-[#F5F5F5] border-[1.14px] border-[#EEEEEE] focus:outline-none focus:bg-gray-100 
              disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:hover:bg-white/10
              dark:focus:bg-white/10 cursor-pointer`}
          aria-label="Previous"
        >
          <svg
            className="shrink-0 size-3.5 cursor-pointer"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path d="m15 18-6-6 6-6"></path>
          </svg>
          <span className="sr-only">Previous</span>
        </button>

        <div className="flex items-center gap-x-1">
          {visiblePages.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageClick(page)}
             className={`min-h-9.5 min-w-9.5 flex cursor-pointer justify-center items-center 
              ${currentPage === page 
                ? 'bg-[#7065F0] text-[#FEFEFE] hover:bg-[#7065F0] focus:bg-[#7065F0]' 
                : 'text-gray-800 bg-[#F5F5F5] border-[1.14px] border-[#EEEEEE]'} 
              py-2 px-3 text-sm rounded-lg focus:outline-none disabled:opacity-50 
              disabled:pointer-events-none dark:bg-neutral-600 dark:text-white dark:focus:bg-neutral-500`}
            aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
          
          {totalPages > visiblePages[visiblePages.length - 1] && (
            <div className="hs-tooltip inline-block">
              <button
                type="button"
                className="hs-tooltip-toggle group cursor-pointer min-h-9.5 min-w-9.5 flex justify-center items-center text-gray-400 hover:text-[#7065F0] p-2 text-sm rounded-lg focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-500 dark:hover:text-blue-500 dark:focus:bg-white/10"
                onClick={() => handlePageClick(Math.min(visiblePages[visiblePages.length - 1] + 1, totalPages))}
              >
                <span className="group-hover:hidden text-xs cursor-pointer">•••</span>
                <svg
                  className="group-hover:block hidden shrink-0 size-5"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="m6 17 5-5-5-5"></path>
                  <path d="m13 17 5-5-5-5"></path>
                </svg>
                <span
                  className="hs-tooltip-content hs-tooltip-shown:opacity-100 hs-tooltip-shown:visible opacity-0 transition-opacity inline-block absolute invisible z-10 py-1 px-2 bg-gray-900 text-xs font-medium text-white rounded-md shadow-2xs dark:bg-neutral-700"
                  role="tooltip"
                >
                  Next pages
                </span>
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`min-h-9.5 cursor-pointer min-w-9.5 py-2 px-2.5 inline-flex justify-center items-center gap-x-2 text-sm rounded-lg text-gray-800 bg-[#F5F5F5] border-[1.14px] border-[#EEEEEE] focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:hover:bg-white/10 dark:focus:bg-white/10`}
          aria-label="Next"
        >
          <span className="sr-only">Next</span>
          <svg
            className="shrink-0 size-3.5 cursor-pointer"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </button>
      </nav>
    </div>
  );
};

export default Pagination;