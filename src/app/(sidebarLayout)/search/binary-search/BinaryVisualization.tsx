"use client";

import { useBinarySearchMutation } from "@/redux/api/searchApi";
import React, { useState, useEffect } from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import Link from 'next/link';

const BinaryVisualization = () => {
  const [arrayInput, setArrayInput] = useState("");
  const [target, setTarget] = useState("");
  const [resArray, setResArray] = useState<number[]>([]);
  const [steps, setSteps] = useState<
    { left: number; right: number; mid: number; value: number }[]
  >([]);
  const [currentStep, setCurrentStep] = useState(0);

  const [searchInfo] = useBinarySearchMutation();

  const handleVisualization = async () => {
    let updatedArray: number[] = arrayInput
      .split(",")
      .map((i) => Number(i.trim()));

    const searchingData = {
      array: updatedArray,
      target: Number(target),
    };

    try {
      const res = await searchInfo(searchingData).unwrap();
      if (res?.data) {
        setResArray(res?.data?.array);
        setSteps(res?.data?.steps);
        setCurrentStep(0);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        handleNextStep();
      } else if (event.key === "ArrowLeft") {
        handlePrevStep();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentStep, steps]);

  return (
    <div className="max-w-3xl p-6 bg-gray-900 text-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
        Binary Search Visualization
      </h1>

      {/* Array Input */}
      <div className="flex items-center space-x-4 mb-4">
        <label className="text-lg font-semibold w-40">Array Element</label>
        <input
          type="text"
          value={arrayInput}
          onChange={(e) => setArrayInput(e.target.value)}
          placeholder="e.g. 1, 2, 3, 4, 5, 6"
          className="w-full p-2 text-black rounded-lg border border-gray-400"
        />
      </div>

      {/* Target Input */}
      <div className="flex items-center space-x-4 mb-4">
        <label className="text-lg font-semibold w-40">Target</label>
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Enter target number"
          className="w-full p-2 text-black rounded-lg border border-gray-400"
        />
      </div>

      {/* Visualize Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={handleVisualization}
          className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition transform hover:scale-105 shadow-lg"
        >
          Visualize
        </button>
      </div>

      {resArray.length > 0 && (
        <div className="mt-8 text-white">
          {/* Scrollable Array */}
          <div className="overflow-x-auto">
            <div className="flex items-center justify-center space-x-2 px-4 py-3 bg-gray-800 rounded-lg shadow-md min-w-max">
              {resArray.map((element, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`border px-5 py-2 rounded-lg shadow-lg text-lg font-semibold transition 
                      ${
                        index === steps[currentStep]?.mid
                          ? "bg-red-500 text-white border-red-700"
                          : index === steps[currentStep]?.left
                          ? "bg-blue-500 text-white border-blue-700"
                          : index === steps[currentStep]?.right
                          ? "bg-green-500 text-white border-green-700"
                          : "bg-gray-200 text-black"
                      }`}
                  >
                    {element}
                  </div>
                  <p className="text-sm text-gray-400">{index}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step Controls */}
          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={handlePrevStep}
              disabled={currentStep === 0}
              className={`px-4 py-2 font-semibold rounded-lg shadow-md transition transform hover:scale-105 
                ${
                  currentStep === 0
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                    : "bg-red-500 text-white hover:bg-red-600"
                }`}
            >
              ⬅ Step Back
            </button>

            <button
              onClick={handleNextStep}
              disabled={currentStep >= steps.length - 1}
              className={`px-4 py-2 font-semibold rounded-lg shadow-md transition transform hover:scale-105 
                ${
                  currentStep >= steps.length - 1
                    ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                    : "bg-green-500 text-white hover:bg-green-600"
                }`}
            >
              Step Forward ➡
            </button>
          </div>

          {/* Step Display */}
          <p className="text-center text-lg font-semibold mt-4 text-gray-300">
            Step {currentStep + 1} of {steps.length}
          </p>

          <div className="text-center mt-4 p-3 bg-gray-700 rounded-lg shadow-md text-lg font-semibold">
            {steps[currentStep] && (
              <BlockMath
                math={`\\text{Mid} = \\frac{${steps[currentStep]?.left} + ${steps[currentStep]?.right}}{2} = ${steps[currentStep]?.mid}`}
              />
            )}
          </div>

          {/* Left, Mid, Right Display */}
          <div className="text-center mt-4 p-3 bg-gray-700 rounded-lg shadow-md">
            <p className="text-md">
              <span className="font-semibold text-blue-400">Left:</span>{" "}
              {steps[currentStep]?.left} |{" "}
              <span className="font-semibold text-red-400">Mid:</span>{" "}
              {steps[currentStep]?.mid} |{" "}
              <span className="font-semibold text-green-400">Right:</span>{" "}
              {steps[currentStep]?.right}
            </p>
          </div>

          {/* Matching Result */}
          <div className="text-center mt-6 p-4 rounded-lg shadow-md text-lg font-semibold">
            {steps[currentStep]?.value === Number(target) ? (
              <p className="text-green-400 text-2xl font-bold">
                🎯 Element Match!
              </p>
            ) : currentStep === steps.length - 1 ? (
              <p className="text-red-400 text-2xl font-bold">
                ❌ Do Not Match Element
              </p>
            ) : (
              <p className="text-yellow-400">Searching...</p>
            )}
          </div>
        </div>
      )}

      <Link href={`/problem/${'binary'}`}>
        <button className="mt-16">Go to Problem</button>
      </Link>
    </div>
  );
};

export default BinaryVisualization;
