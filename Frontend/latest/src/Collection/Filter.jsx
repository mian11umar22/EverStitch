import React from "react";

export default function Filter({
  categorycheck,
  setcategory,
  subcategorycheck,
  setsubcategory,
}) {
  const handleCategory = (e) => {
    const { checked, value } = e.target;
    setcategory(
      checked
        ? [...categorycheck, value]
        : categorycheck.filter((v) => v !== value)
    );
  };

  const handleSubcategory = (e) => {
    const { checked, value } = e.target;
    setsubcategory(
      checked
        ? [...subcategorycheck, value]
        : subcategorycheck.filter((v) => v !== value)
    );
  };

  return (
    <aside className="w-full max-w-xs">
      {/* Title */}
      <h2 className="text-2xl font-bold tracking-wide text-black mb-6">
        FILTERS
      </h2>

      {/* Categories */}
      <fieldset className="border border-gray-200 rounded-md p-5 mb-6">
        <legend className="px-1 text-sm font-bold uppercase text-black">
          Categories
        </legend>

        <div className="mt-3 space-y-4">
          <label
            htmlFor="Men"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Men"
              type="checkbox"
              value="Men"
              checked={categorycheck.includes("Men")}
              onChange={handleCategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Men</span>
          </label>

          <label
            htmlFor="Women"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Women"
              type="checkbox"
              value="Women"
              checked={categorycheck.includes("Women")}
              onChange={handleCategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Women</span>
          </label>

          <label
            htmlFor="Kids"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Kids"
              type="checkbox"
              value="Kids"
              checked={categorycheck.includes("Kids")}
              onChange={handleCategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Kids</span>
          </label>
        </div>
      </fieldset>

      {/* Type */}
      <fieldset className="border border-gray-200 rounded-md p-5">
        <legend className="px-1 text-sm font-bold uppercase text-black">
          Type
        </legend>

        <div className="mt-3 space-y-4">
          <label
            htmlFor="Topwear"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Topwear"
              type="checkbox"
              value="Topwear"
              checked={subcategorycheck.includes("Topwear")}
              onChange={handleSubcategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Topwear</span>
          </label>

          <label
            htmlFor="Bottomwear"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Bottomwear"
              type="checkbox"
              value="Bottomwear"
              checked={subcategorycheck.includes("Bottomwear")}
              onChange={handleSubcategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Bottomwear</span>
          </label>

          <label
            htmlFor="WinterWear"
            className="flex items-center gap-3 text-gray-800"
          >
            <input
              id="Winterwear"
              type="checkbox"
              value="Winterwear"
              checked={subcategorycheck.includes("Winterwear")}
              onChange={handleSubcategory}
              className="h-4 w-4 rounded border-gray-400 text-orange-500 focus:ring-orange-500"
            />
            <span>Winterwear</span>
          </label>
        </div>
      </fieldset>
    </aside>
  );
}
