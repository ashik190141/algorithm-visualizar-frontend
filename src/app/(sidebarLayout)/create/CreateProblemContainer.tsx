"use client";

import React, { useMemo, useRef, useState } from "react";
import JoditEditor from "jodit-react";
import { useCreateProblemMutation } from "@/redux/api/problemApi";

const problemOptions = [
  { label: "Binary Search", value: "binary" },
  { label: "Linear Search", value: "linear" },
];

const CreateProblemContainer = () => {
  const editorRef = useRef(null);

  const [problem, setProblem] = useState({
    title: "",
    description: "",
    inputFormat: "",
    outputFormat: "",
    constraint: "",
  });

  const [exampleInput, setExampleInput] = useState([{ input: "", output: "" }]);
  const [testCase, setTestCase] = useState([{ input: "", output: "" }]);

  const editorConfig = useMemo(
    () => ({
      readonly: false,
      height: 200,
      toolbarSticky: false,
      placeholder: "Start typing...",
      showCharsCounter: true,
      showWordsCounter: true,
      showXPathInStatusbar: false,
      buttons: [
        "bold",
        "italic",
        "underline",
        "|",
        "ul",
        "ol",
        "|",
        "font",
        "fontsize",
        "paragraph",
        "brush",
        "|",
        "link",
        "image",
        "|",
        "align",
        "undo",
        "redo",
        "|",
        "hr",
        "symbol",
        "fullsize",
      ],
    }),
    []
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProblem({ ...problem, title: e.target.value });
  };

  const handleEditorChange = (field: string, value: string) => {
    setProblem({ ...problem, [field]: value });
  };

  const handleExampleChange = (
    index: number,
    field: "input" | "output",
    value: string
  ) => {
    const newExamples = [...exampleInput];
    newExamples[index] = { ...newExamples[index], [field]: value };
    setExampleInput(newExamples);
  };

  const addExample = () =>
    setExampleInput([...exampleInput, { input: "", output: "" }]);
  const removeExample = (index: number) =>
    setExampleInput(exampleInput.filter((_, i) => i !== index));

  const handleTestCaseChange = (
    index: number,
    field: "input" | "output",
    value: string
  ) => {
    const newTestCases = [...testCase];
    newTestCases[index] = { ...newTestCases[index], [field]: value };
    setTestCase(newTestCases);
  };

  const addTestCase = () =>
    setTestCase([...testCase, { input: "", output: "" }]);
  const removeTestCase = (index: number) =>
    setTestCase(testCase.filter((_, i) => i !== index));

  const [createProblem] = useCreateProblemMutation();

  const handleSubmit = async () => {
    const finalProblem = { ...problem, exampleInput, testcase: testCase };
    // console.log(finalProblem);
    try {
      const res = await createProblem(finalProblem).unwrap();
      console.log(res);
      if (res.success) {
        
      } else {
        
      }
    } catch (err) {
      console.log(err);
    }
    // console.log(finalProblem);
  };

  return (
    <div className="mx-auto p-8 text-white rounded-xl shadow-2xl">
      <h1 className="text-4xl font-bold text-center mb-8 text-blue-400 flex items-center justify-center gap-3">
        📝 Create a New Problem
      </h1>

      {/* ✅ Title Dropdown */}
      <div className="mb-6 text-black">
        <label className="block text-xl font-semibold mb-2">Title</label>
        <select
          name="title"
          value={problem.title}
          onChange={handleTitleChange}
          className="w-full p-3 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-400 transition"
        >
          <option value="">Select a Problem Type</option>
          {problemOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* ✅ Description */}
      <div className="mb-6 text-black">
        <label className="block text-xl font-semibold mb-2">Description</label>
        <JoditEditor
          ref={editorRef}
          value={problem.description}
          config={editorConfig}
          onBlur={(newContent) => handleEditorChange("description", newContent)}
        />
      </div>

      {/* ✅ Input / Output Format */}
      <div className="grid grid-cols-1 gap-6 text-black">
        <div>
          <label className="block text-xl font-semibold mb-2">
            Input Format
          </label>
          <JoditEditor
            value={problem.inputFormat}
            config={editorConfig}
            onBlur={(newContent) =>
              handleEditorChange("inputFormat", newContent)
            }
          />
        </div>
        <div>
          <label className="block text-xl font-semibold mb-2">
            Output Format
          </label>
          <JoditEditor
            value={problem.outputFormat}
            config={editorConfig}
            onBlur={(newContent) =>
              handleEditorChange("outputFormat", newContent)
            }
          />
        </div>
      </div>

      {/* ✅ Constraints */}
      <div className="mt-6 text-black">
        <label className="block text-xl font-semibold mb-2">Constraints</label>
        <JoditEditor
          value={problem.constraint}
          config={editorConfig}
          onBlur={(newContent) => handleEditorChange("constraint", newContent)}
        />
      </div>

      {/* ✅ Example Inputs */}
      <div className="mt-6 text-black">
        <h3 className="text-xl font-semibold text-black mb-2">
          Example Inputs and Outputs
        </h3>
        {exampleInput.map((ex, index) => (
          <div key={index} className="mb-2 bg-gray-800 p-3 rounded-lg">
            <label className="block text-white text-xl font-semibold mb-2">Input</label>
            <JoditEditor
              value={ex.input}
              config={editorConfig}
              onBlur={(newContent) =>
                handleExampleChange(index, "input", newContent)
              }
            />
            <label className="block text-white text-xl font-semibold my-2">Output</label>
            <JoditEditor
              value={ex.output}
              config={editorConfig}
              onBlur={(newContent) =>
                handleExampleChange(index, "output", newContent)
              }
            />
            <button
              onClick={() => removeExample(index)}
              className="text-red-500 text-xl ml-2 flex my-2"
            >
              ❌
            </button>
          </div>
        ))}
        <button
          onClick={addExample}
          className="mt-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
        >
          ➕ Add Example
        </button>
      </div>

      {/* ✅ Test Cases */}
      <div className="mt-6 text-black">
        <h3 className="text-xl font-semibold mb-2">Test Cases</h3>
        {testCase.map((test, index) => (
          <div key={index} className="mb-2 bg-gray-800 p-3 rounded-lg">
            <label className="block text-white text-xl font-semibold mb-2">Input</label>
            <JoditEditor
              value={test.input}
              config={editorConfig}
              onBlur={(newContent) =>
                handleTestCaseChange(index, "input", newContent)
              }
            />
            <label className="block text-white text-xl font-semibold my-2">Output</label>
            <JoditEditor
              value={test.output}
              config={editorConfig}
              onBlur={(newContent) =>
                handleTestCaseChange(index, "output", newContent)
              }
            />
            <button
              onClick={() => removeTestCase(index)}
              className="text-red-500 text-xl ml-2"
            >
              ❌
            </button>
          </div>
        ))}
        <button
          onClick={addTestCase}
          className="mt-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
        >
          ➕ Add Test Case
        </button>
      </div>

      {/* ✅ Submit Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-green-500 text-white text-lg font-semibold rounded-lg hover:bg-green-600 transition transform hover:scale-105 shadow-lg"
        >
          ✅ Submit Problem
        </button>
      </div>
    </div>
  );
};

export default CreateProblemContainer;
