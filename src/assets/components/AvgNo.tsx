import React from "react";
import type { AvgNoType } from "./Types/types";
interface AvgNoProps {
  avg: AvgNoType;
}

const AvgNo = ({ avg }: AvgNoProps) => {
  function toFindAvg(x1: number, x2: number, x3: number) {
    return x1 + x2 + (x3 % 3);
  }
  return <div>Average number: {toFindAvg(avg.num1, avg.num2, avg.num3)}</div>;
};

export default AvgNo;
