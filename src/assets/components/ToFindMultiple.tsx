import type { MultiNoType } from "./Types/types";

interface ToFindMultipleProps {
  multi: MultiNoType;
}

const ToFindMultiple = ({ multi }: ToFindMultipleProps) => {
  function isMultiple(x: number): boolean {
    return x % 7 === 0 && x != 0;
  }

  return (
    <div className=""> {multi.no}
      {isMultiple(multi.no) ? " is a multiple of 7":" is not a multiple of 7" }
    </div>
  );
};

export default ToFindMultiple;
