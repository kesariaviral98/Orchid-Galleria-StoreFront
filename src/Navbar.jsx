const Navbar = ({
  categories,
  inventoryCount,
  query,
  selectedCategory,
  setQuery,
  setSelectedCategory,
  totalCount,
}) => {
  return (
    <header className="mb-8 overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Bengaluru Mall Offers
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Orchid Galleria
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Explore rotating product deals with per-variant countdown timers.
            Search the catalog, filter by category, and reveal live variant availability.
          </p>
        </div>

        <div className="grid gap-4 rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-white/8 p-4">
              <p className="text-white/60">Visible products</p>
              <p className="mt-2 text-3xl font-bold">{inventoryCount}</p>
            </div>
            <div className="rounded-2xl bg-white/8 p-4">
              <p className="text-white/60">Total products</p>
              <p className="mt-2 text-3xl font-bold">{totalCount}</p>
            </div>
          </div>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-white/80">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, brand, store, tag..."
              className="rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300"
            />
          </label>

          <label className="grid gap-2 text-sm">
            <span className="font-medium text-white/80">Category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
