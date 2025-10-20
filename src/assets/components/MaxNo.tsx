import type { MaxNoType } from "./Types/types";

interface MaxNoProps {
  max:MaxNoType
}

const MaxNumber = ({ max }: MaxNoProps) => {
  function isMaximum(n1: number, n2: number, n3: number) {
    if (n1 > n2 && n1 > n3) {
      return n1;
    } else if (n2 > n3) {
      return n2;
    }
      return n3
    
  }
  return(  
<div className="font-semibold">Maximum number is : {isMaximum(max.x, max.y, max.z) } </div>
);

};

export default MaxNumber;
