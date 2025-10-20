import React from "react";
import type { NegativeNoType } from "./Types/types";
interface NegativeNoProps {
  negative: NegativeNoType;
}

const NegativeNo = ({ negative }: NegativeNoProps) => {
  function isNegative(x: number) {
    if (x < 0) return x;
  }

  return (
    <div>
      {isNegative(negative.n)
        ? "It is a negative number"
        : "It is not a negative number"}
    </div>
  );
};

export default NegativeNo;
