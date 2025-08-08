"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useGetProblemQuery, useRunProblemMutation } from "@/redux/api/problemApi";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
});

import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { Example, Problem, ResponseData } from "../type";
import ResultDisplay from './ShowResult';

const ProblemStatement = ({ params }: { params: string }) => {
  const { data, isLoading } = useGetProblemQuery(params);
  const problems = data?.data || [];

  const [activeTab, setActiveTab] = useState<number>(0);
  const [code, setCode] = useState<string>("");
  const [id, setId] = useState<string>("");
  const [language, setLanguage] = useState<string>("python");
  const [output, setOutput] = useState<ResponseData | null>(null);
  const [loading, setLoading] = useState<boolean | undefined>(false);
  const [submit, setSubmit] = useState<boolean | undefined>(false);
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);

  useEffect(()=>{
    setId(problems[0]?.id);
    setCurrentProblem(problems[activeTab]);
  },[problems])

  const languageExtensions: any = {
    python: python(),
    cpp: cpp(),
    java: java(),
    javascript: javascript(),
  };

  const [problemData] = useRunProblemMutation();

  const handleRunCode = async () => {
    setLoading(true);
    setOutput(null);

    try {
      const data = {
        id: id,
        body: {
          language,
          code,
          status:"run"
        }
      }
      
      const result = await problemData(data).unwrap();
      setOutput(result)
      
    } catch (error) {
      setOutput(null);
    } finally{
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setSubmit(true);
    setOutput(null);

    try {
      const data = {
        id: id,
        body: {
          language,
          code,
          status: "submit",
        },
      };

      const result = await problemData(data).unwrap();
      setOutput(result);
    } catch (error) {
      setOutput(null);
    } finally {
      setSubmit(false);
    }
  };

  return (
    <div className="p-6 text-black rounded-lg shadow-xl">
      <div className="flex space-x-2 pb-2">
        {problems.map((problem: Problem, index: number) => (
          <button
            key={index}
            onClick={() => {
              setActiveTab(index);
              setId(problem.id);
            }}
            className={`px-4 py-2 rounded-t-lg font-semibold transition ${
              activeTab === index
                ? "bg-blue-500 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Problem {index + 1}
          </button>
        ))}
      </div>

      {isLoading ? (
        <p className="text-gray-300 text-center">Loading problems...</p>
      ) : currentProblem ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 📝 Left Side: Problem Statement */}
          <div className="p-6 rounded-lg bg-gray-800">
            <h2 className="text-2xl font-bold text-blue-400">
              Problem Statement
            </h2>
            <p
              className="text-gray-300 mt-2 text-justify"
              dangerouslySetInnerHTML={{ __html: currentProblem.description }}
            ></p>

            <h4 className="text-lg font-semibold mt-4 text-yellow-400">
              📥 Input Format
            </h4>
            <p
              className="text-gray-300 text-justify"
              dangerouslySetInnerHTML={{ __html: currentProblem.inputFormat }}
            ></p>

            <h4 className="text-lg font-semibold mt-4 text-green-400">
              📤 Output Format
            </h4>
            <p
              className="text-gray-300 text-justify"
              dangerouslySetInnerHTML={{ __html: currentProblem.outputFormat }}
            ></p>

            <h4 className="text-lg font-semibold mt-4 text-purple-400">
              ⚠️ Constraints
            </h4>
            <p
              className="text-gray-300 text-justify"
              dangerouslySetInnerHTML={{ __html: currentProblem.constraint }}
            ></p>

            <h4 className="text-lg font-semibold mt-6 text-cyan-400">
              📝 Example Inputs & Outputs
            </h4>
            <div className="mt-2">
              {currentProblem.exampleInput?.map(
                (example: Example, index: number) => (
                  <div key={index} className="p-4 bg-gray-700 rounded-lg mt-2">
                    <h5 className="text-md font-semibold text-yellow-300">
                      Example {index + 1}
                    </h5>
                    <div className="mt-2">
                      <strong className="text-blue-300">Input:</strong>
                      <p
                        className="text-gray-300 bg-gray-800 p-2 rounded"
                        dangerouslySetInnerHTML={{ __html: example.input }}
                      ></p>
                    </div>
                    <div className="mt-2">
                      <strong className="text-green-300">Output:</strong>
                      <p
                        className="text-gray-300 bg-gray-800 p-2 rounded"
                        dangerouslySetInnerHTML={{ __html: example.output }}
                      ></p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* 💻 Right Side: Code Editor */}
          <div className="p-6 rounded-lg bg-gray-800">
            <h2 className="text-2xl font-bold text-blue-400">Code Runner</h2>

            <select
              className="w-full p-2 mt-3 bg-gray-700 text-white rounded-lg"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="javascript">JavaScript</option>
              <option value="java">Java</option>
            </select>

            <div className="mt-4 border border-gray-600 rounded-lg">
              <CodeMirror
                value={code}
                height="500px"
                theme={dracula}
                extensions={[languageExtensions[language]]}
                onChange={(newCode) => setCode(newCode)}
              />
            </div>

            <div className="mt-4 flex space-x-4">
              <button
                onClick={handleRunCode}
                disabled={loading}
                className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
              >
                {loading ? "⏳ Running..." : "▶️ Run"}
              </button>
              <button
                onClick={handleSubmit}
                disabled={submit}
                className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
              >
                {submit ? "⏳ Submitting..." : "✅ Submit"}
              </button>
            </div>

            {output && (
              <div className="mt-4 p-4 bg-gray-700 rounded-lg">
                <h3 className="text-lg font-semibold text-yellow-300">
                  📜 Output
                </h3>
                <pre className="text-gray-300 whitespace-pre-wrap">
                  <ResultDisplay result={output} />
                </pre>
              </div>
            )}
          </div>
        </div>
      ) : (
        <p className="text-red-500 text-center">No problems found.</p>
      )}
    </div>
  );
};

export default ProblemStatement;
