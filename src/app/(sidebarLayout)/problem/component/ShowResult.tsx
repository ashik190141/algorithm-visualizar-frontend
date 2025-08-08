import TransitionsModal from "@/Modal/Modal";
import { Success } from "@/Notify/Success";
import React from "react";
import { ResponseData, Result } from "../type";

const ResultDisplay = ({ result }: { result: ResponseData }) => {
  const [open, setOpen] = React.useState(true);

  const handleOpen = () => setOpen(true);

  if (!result.data.success) {
    return (
      <p className="text-red-500 text-lg font-semibold">❌ Error</p>
    );
  }

  const { data } = result;

  return (
    <div className="mt-6 p-4 bg-gray-800 rounded-lg shadow-lg">
      {result.data.success && <h3 className="text-xl font-bold text-green-400">
        ✅ Success! Test Results
      </h3>}

      {data?.data?.map((test: Result, index: number) => (
        <div
          key={index}
          className={`mt-4 p-3 rounded-lg ${
            test.passed ? "bg-green-600" : "bg-red-600"
          }`}
        >
          <h4 className="text-lg font-semibold text-white">
            Test Case {index + 1}
          </h4>

          {/* 📥 Input */}
          <div className="mt-2">
            <span className="text-yellow-300 font-semibold">📥 Input:</span>
            <pre className="bg-gray-900 p-2 rounded text-gray-300">
              {test.input}
            </pre>
          </div>

          {/* ✅ Expected Output */}
          <div className="mt-2">
            <span className="text-blue-300 font-semibold">
              ✅ Expected Output:
            </span>
            <pre className="bg-gray-900 p-2 rounded text-gray-300">
              {test.expectedOutput}
            </pre>
          </div>

          {/* 🎯 Actual Output */}
          <div className="mt-2">
            <span className="text-green-300 font-semibold">
              🎯 Actual Output:
            </span>
            <pre className="bg-gray-900 p-2 rounded text-gray-300">
              {test.actualOutput}
            </pre>
          </div>

          {/* 🚨 Error Message */}
          {test.error && test.error !== "No Errors" && (
            <div className="mt-2">
              <span className="text-red-400 font-semibold">🚨 Error:</span>
              <pre className="bg-gray-900 p-2 rounded text-red-300">
                {test.error}
              </pre>
            </div>
          )}

          {/* ✅ Passed Status */}
          <div className="mt-2">
            {test.passed ? (
              <span className="text-green-400 font-semibold">
                ✔ Test Passed
              </span>
            ) : (
              <span className="text-red-400 font-semibold">❌ Test Failed</span>
            )}
          </div>
        </div>
      ))}

      {
        data?.data === null && <TransitionsModal open={open} setOpen={setOpen} message="Accepted!! Congratulation">
          <Success />
        </TransitionsModal>
      }
    </div>
  );
};

export default ResultDisplay;
