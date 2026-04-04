import React, { useState } from "react";
import Variants from "./Variants";

const Card = ({ name, image, variants }) => {
  const [show, setShow] = useState(false);

  function toggle() {
    setShow((prev) => !prev);
  }

  const imgSrc = Array.isArray(image) ? image[0] : image;

  return (
    <div className="flex flex-col w-full max-w-md border items-center bg-white shadow-lg mb-10 p-4 rounded">
      <img src={imgSrc} alt={name} className="mb-2 rounded" />
      <div className="font-bold text-lg mb-2">{name}</div>
      <button onClick={toggle} className="border p-1 mb-2 bg-blue-100 hover:bg-blue-200 rounded">
        {show ? "Hide Variants" : "Show Variants"}
      </button>
      {show && (
        <div className="w-full mt-6 flex flex-col gap-4">
          {variants.map((v, idx) => (
            <Variants
              key={v.sku || idx}
              attributes={v.attributes}
              pricing={v.pricing}
              ttlSeconds={v.ttlSeconds}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Card;
