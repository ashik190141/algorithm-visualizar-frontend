import { Metadata } from "next";
import React from "react";
import BinaryConcept from "./BinaryConcept";
import BinaryVisualization from "./BinaryVisualization";

export const metadata: Metadata = {
  title: "Binary Search",
};

const binarySearch = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div>
        <BinaryConcept />
      </div>
      <div>
        <BinaryVisualization />
      </div>
    </div>
  );
};

export default binarySearch;
