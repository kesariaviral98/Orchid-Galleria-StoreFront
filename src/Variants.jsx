import { useEffect, useState } from "react";

const Variants = ({ attributes, pricing, ttlSeconds }) => {
  const [remaining, setRemaining] = useState(ttlSeconds);

  useEffect(() => {
    if (remaining <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [remaining]);

  const expired = remaining === 0;
  const formattedCountdown =
    remaining >= 60
      ? `${Math.floor(remaining / 60)}m ${String(remaining % 60).padStart(2, "0")}s`
      : `${remaining}s`;

  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-slate-900">
            {attributes.colour} / {attributes.size}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Material: {attributes.material}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] ${
            expired
              ? "bg-red-100 text-red-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {expired ? "Sold out" : "Live deal"}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Sale price
          </p>
          <p className="text-2xl font-bold text-slate-950">
            {pricing.currency} {pricing.salePrice.toFixed(2)}
          </p>
          <p className="text-sm text-slate-500">
            MRP <span className="line-through">{pricing.mrp.toFixed(2)}</span> ·{" "}
            {pricing.discountPercent}% off
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Countdown
          </p>
          <p className={`text-sm font-semibold ${expired ? "text-red-600" : "text-emerald-700"}`}>
            {expired ? "Offer expired" : formattedCountdown}
          </p>
        </div>
      </div>

      <button
        type="button"
        className={`mt-4 w-full rounded-full px-4 py-3 font-semibold text-white transition ${
          expired
            ? "cursor-not-allowed bg-slate-300"
            : "bg-slate-950 hover:bg-amber-500 hover:text-slate-950"
        }`}
        disabled={expired}
        onClick={() => alert("Added to cart!")}
      >
        {expired ? "Unavailable" : "Add to cart"}
      </button>
    </div>
  );
};

export default Variants;
