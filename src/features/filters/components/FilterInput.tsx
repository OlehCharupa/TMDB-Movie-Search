import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const INPUT_CLASSNAME =
  "w-full h-12 px-4 text-sm transition-all bg-white border-2 border-gray-200 shadow-sm rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none";

const FilterInput: React.FC<Props> = ({
  label,
  error,
  ...props
}) => {
  return (
    <div className="relative">
      <label className="block mb-1 text-sm font-medium">
        {label}
      </label>

      <input
        {...props}
        className={`${INPUT_CLASSNAME} ${
          error ? "border-red-500" : ""
        }`}
      />

      {error && (
        <p className="absolute bottom-[-15px] left-0 mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default FilterInput;