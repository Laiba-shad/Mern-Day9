import React from "react";
interface SumOfNaturalNoProps {
  no:number;
}

const SumOfNaturalNo = ({no}:SumOfNaturalNoProps) => {
  function sum(n:number): number {
    return (n * (n + 1)) / 2
  } 

  return <div>Sum Of Natural Number: {sum(no)}</div>;
};

export default SumOfNaturalNo;
