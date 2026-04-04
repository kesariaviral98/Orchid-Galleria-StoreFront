import React, { useEffect, useState } from "react";

const Variants = ({ attributes, pricing, ttlSeconds }) => {
  const [remaining, setRemaining] = useState(ttlSeconds);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (expired) return;
    if (remaining <= 0) {
      setExpired(true);
      return;
    }
    const timer = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [remaining, expired]);

  return (
    <div className="border p-2 m-2 rounded w-full flex flex-col items-center h-100 mt-10">
      <div className="font-semibold">Colour: {attributes.colour}</div>
      <div>Size: {attributes.size}</div>
      <div>Material: {attributes.material}</div>
      <div>
        Price:{" "}
        <span className=" text-gray-400">₹{pricing.mrp}</span>{" "}
        
      </div>
      {expired ? (
        <div className="text-red-500 font-bold mt-2">Expired</div>
      ) : (
        <div className="text-green-600 mt-2">Expires in: {remaining}s</div>
      )}
      <button
        className={`mt-3 px-4 py-2 rounded bg-blue-600 text-white font-semibold ${expired ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"}`}
        disabled={expired}
        onClick={() => alert("Added to cart!")}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Variants;
