'use client';
import { ChevronDown } from 'lucide-react';

const EngineersDropDown = ({
  label,
  selected,
  setSelected,
  open,
  setOpen,
  options
}) => {
  return (
    <div className="relative w-full">
      <button
        type="button"
        className="w-full border px-3 py-2 flex items-center justify-between rounded-lg"
        onClick={() => setOpen(!open)}
      >
        <span>{selected ? selected.label : `Select ${label}`}</span>
        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="absolute left-0 top-full w-full bg-white border rounded-lg shadow mt-1 z-10">
          {options.map((option) => (
            <div
              key={option.value}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EngineersDropDown;
