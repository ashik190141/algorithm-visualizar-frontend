import { Metadata } from "next";
import React from "react";
import ProblemStatement from "../component/ProblemStatement";

interface IParams {
  params: {
    algo: string;
  };
}

export const metadata: Metadata = {
  title: "Problem Solving",
};

const SetProblem = ({ params }: IParams) => {
  return (
    <div>
      <ProblemStatement params={params.algo} />
    </div>
  );
};

export default SetProblem;
