import { useState } from "react";
import Variants from "./Variants";

const Card = ({ brand, category, image, name, store, variants }) => {
  const [show, setShow] = useState(false);

  const toggle = () => {
    setShow((prev) => !prev);
  };

  const imgSrc = Array.isArray(image) ? image[0] : image;
  const variantCount = variants.length;

  return (
    <article className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
      <img
        src={imgSrc}
        alt={name}
        className="h-60 w-full object-cover"
        loading="lazy"
      />

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
            {category}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{brand}</span>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-slate-950">{name}</h2>
          <p className="mt-1 text-sm text-slate-600">{store}</p>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <span>{variantCount} variant{variantCount > 1 ? "s" : ""} available</span>
          <button
            type="button"
            onClick={toggle}
            className="rounded-full bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            {show ? "Hide variants" : "View variants"}
          </button>
        </div>

        {show && (
          <div className="grid gap-4">
            {variants.map((variant, idx) => (
              <Variants
                key={variant.sku || idx}
                attributes={variant.attributes}
                pricing={variant.pricing}
                ttlSeconds={variant.ttlSeconds}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default Card;
