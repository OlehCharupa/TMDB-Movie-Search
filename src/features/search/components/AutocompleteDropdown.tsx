import React from "react";

type Item = {
  id: number;
  title: string;
  year?: string;
};

type Props = {
  isOpen: boolean;
  items: Item[];
};

const AutocompleteDropdown: React.FC<Props> = ({ isOpen, items }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-lg max-h-72 overflow-y-auto mt-2 border border-purple-200 z-[10002]">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 px-4 py-3 border-b cursor-pointer last:border-none hover:bg-gray-100"
        >
          <div className="w-10 bg-gray-200 rounded h-14 shrink-0" />

          <div>
            <h4 className="text-sm font-semibold">{item.title}</h4>
            <p className="text-xs text-gray-500">{item.year}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AutocompleteDropdown;