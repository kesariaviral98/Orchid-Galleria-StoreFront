import { useDeferredValue, useState } from "react";
import Card from "./Card";
import Navbar from "./Navbar";
import data from "./data.json";

const inventory = data.inventory;
const categories = ["All", ...new Set(inventory.map((item) => item.category.primary))];

const App = () => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const filteredInventory = inventory.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category.primary === selectedCategory;

    const searchableText = [
      item.name,
      item.brand.name,
      item.store.name,
      item.category.primary,
      ...(item.tags ?? []),
      ...(item.meta?.search?.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      deferredQuery.length === 0 || searchableText.includes(deferredQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#fef3c7,_#fff7ed_35%,_#f8fafc_75%)] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <Navbar
          categories={categories}
          inventoryCount={filteredInventory.length}
          query={query}
          selectedCategory={selectedCategory}
          setQuery={setQuery}
          setSelectedCategory={setSelectedCategory}
          totalCount={inventory.length}
        />

        {filteredInventory.length > 0 ? (
          <section className="grid gap-6 pb-8 md:grid-cols-2 xl:grid-cols-3">
            {filteredInventory.map((item) => (
              <Card
                key={item.id}
                brand={item.brand.name}
                category={item.category.primary}
                image={item.media.images}
                name={item.name}
                store={item.store.name}
                variants={item.variants}
              />
            ))}
          </section>
        ) : (
          <section className="flex flex-1 items-center justify-center py-20">
            <div className="max-w-md rounded-3xl border border-white/70 bg-white/80 p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
              <p className="text-lg font-semibold text-slate-900">
                No products matched your search.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try a different keyword or switch back to the All category.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default App;
