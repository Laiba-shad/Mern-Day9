import "./App.css";
import AvgNo from "./assets/components/AvgNo";
import MaxNumber from "./assets/components/MaxNo";
import NegativeNo from "./assets/components/NegativeNo";
import { ResultCard } from "./assets/components/ResultCard";
import SumOfNaturalNo from "./assets/components/SumOfNaturalNo";
import ToFindMultiple from "./assets/components/ToFindMultiple";
import type { AvgNoType, MarksNoType, MaxNoType, MultiNoType, NegativeNoType } from "./assets/components/Types/types";

function App() {
  const avg: AvgNoType = {
    id: 1,
    num1: 45,
    num2: 223,
    num3: 23,
  };
  const maxno: MaxNoType = {
    id: 2,
    x: 34,
    y: 23,
    z: 283,
  };
  const negno : NegativeNoType  = {
  id:3,
  n:-34,  
  }
  const grade :MarksNoType ={
    id:4,
    marks:34
  }
  const multi : MultiNoType ={
    id:5,
    no :427
  }

  return (
    <div className="border-red-500 bg-gray-300 flex-col justify-between font-semibold p-20 ">
      <MaxNumber max={maxno} />
      <ToFindMultiple multi={multi} />
      <ResultCard grade={grade} />
      <AvgNo avg={avg} />
      <NegativeNo negative={negno} />
      <SumOfNaturalNo no={45}/>
    </div>
  );
}

export default App;
