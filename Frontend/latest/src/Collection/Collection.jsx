import NewsLetter from "../NewsLetter/NewsLetter";
import CollectionData from "./CollectionData";
import Filter from "./Filter";
import { useState } from "react";

export default function Collection() {
  const [categorycheck, setcategory] = useState([]);
  const [subcategorycheck, setsubcategory] = useState([]);

  return (
    <>
      <section className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="md:col-span-1 border-r border-gray-200 pr-4">
            <Filter
              categorycheck={categorycheck}
              setcategory={setcategory}
              subcategorycheck={subcategorycheck}
              setsubcategory={setsubcategory}
            />
          </aside>

          <main className="md:col-span-3">
            <CollectionData
              categorycheck={categorycheck}
              subcategorycheck={subcategorycheck}
            />
          </main>
        </div>
      </section>
      <NewsLetter />
    </>
  );
}
