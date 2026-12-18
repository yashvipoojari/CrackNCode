
import React, { useMemo } from "react";

function LineNumbers({ count = 1, scrollTop = 0 }) {
  const numbers = useMemo(
    () => Array.from(
      { length: Math.max(1, count) },
      (_, index) => index + 1
    ),
    [count]
  );

  return (
    <div className="line-numbers" aria-hidden="true">
      <div
        className="line-numbers-inner"
        style={{
          transform: `translateY(-${scrollTop}px)`
        }}
      >
        {numbers.map((number) => (
          <div className="line-number" key={number}>
            {number}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LineNumbers;
