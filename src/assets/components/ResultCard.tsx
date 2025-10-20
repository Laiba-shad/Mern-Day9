import React from "react";
import type { MarksNoType } from "./Types/types";
interface ResultCardProps {
  grade: MarksNoType;
}

export const ResultCard = ({ grade }: ResultCardProps) => {
  function marksToGrade(n: number): string {
    if (n >= 50 && n <= 75) {
      return "Satisfactory";
    } else if (n < 50) {
      return "Fail";
    }
    return "Good";
  }
  return <div>Grades: {marksToGrade(grade.marks)}</div>;
};
