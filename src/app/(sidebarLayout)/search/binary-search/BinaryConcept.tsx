"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

interface Section {
  title: string;
  content: React.ReactNode;
}

const sections: Section[] = [
  {
    title: "What is Binary Search?",
    content: (
      <>
        <p>
          Binary search is a searching algorithm that finds the position of a
          target value within a sorted array by repeatedly dividing the
          search interval in half. Instead of checking each element one by one
          (linear search), it eliminates half of the elements in each step,
          making the search process much faster.
        </p>
        <h3 className="mt-4 font-semibold text-lg">
          Time Complexity of Binary Search:
        </h3>
        <ul className="list-disc list-inside">
          <li>
            <strong>Best Case:</strong> <InlineMath math="O(1)" /> → If the
            middle element is the target.
          </li>
          <li>
            <strong>Worst & Average Case:</strong>{" "}
            <InlineMath math="O(\log n)" /> → Because the search space is halved
            in each step.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Why Do We Need Binary Search?",
    content: (
      <>
        <p>
          Binary search is significantly faster than linear search, with a time
          complexity of <InlineMath math="O(\log n)" />. It's widely used in
          searching problems, databases, and optimization algorithms.
        </p>
        <h3 className="mt-4 font-semibold text-lg">
          Advantages of Binary Search:
        </h3>
        <ul className="list-disc list-inside">
          <li>
            <strong>Faster than Linear Search:</strong> Instead of checking
            elements one by one (<InlineMath math="O(n)" />
            ), it finds elements in <InlineMath math="O(\log n)" /> time.
          </li>
          <li>
            <strong>Efficient for Large Data:</strong> Works well when handling
            millions of records in sorted form.
          </li>
          <li>
            <strong>Widely Used in Computer Science:</strong> Found in
            databases, search engines, and even low-level system
            implementations.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Binary Search Algorithm",
    content: (
      <>
        <h3 className="mt-4 font-semibold text-lg">Algorithm Steps:</h3>
        <ol className="list-decimal list-inside">
          <li>Sort the array (if not already sorted).</li>
          <li>Find the middle element.</li>
          <li>If it matches the target, return the index.</li>
          <li>If the target is smaller, search the left half.</li>
          <li>If the target is larger, search the right half.</li>
          <li>Repeat until found or search space is empty.</li>
        </ol>
        <h3 className="mt-4 font-semibold text-lg">Mathematical Formula:</h3>
        <BlockMath math={"mid = \\frac{left + right}{2}"} />
      </>
    ),
  },
  {
    title: "Real-World Applications of Binary Search",
    content: (
      <>
        <p>
          Binary search is not just a theoretical concept; it is widely used in
          various **real-world applications** to optimize search and data
          retrieval processes.
        </p>

        <h3 className="mt-4 font-semibold text-lg">
          Where is Binary Search Used?
        </h3>
        <ul className="list-disc list-inside">
          <li>
            <strong>🔍 Search Engines:</strong> Google and Bing use binary
            search variations for fast retrieval of web pages.
          </li>
          <li>
            <strong>📚 Dictionary & Auto-Completion:</strong> When you type in
            Google Search or a dictionary app, Binary Search is used for
            predictive text and auto-suggestions.
          </li>
          <li>
            <strong>🗄️ Database Indexing:</strong> SQL and NoSQL databases use
            Binary Search trees (like B-Trees) to speed up queries.
          </li>
          <li>
            <strong>💾 Operating Systems:</strong> Memory paging and file
            systems use Binary Search for fast data access.
          </li>
          <li>
            <strong>📈 Stock Market Analysis:</strong> Used for trend
            analysis, stock price search, and trading algorithms.
          </li>
          <li>
            <strong>📡 Network Routing:</strong> Fast binary search-based
            lookup tables help determine optimal paths in network
            communications.
          </li>
          <li>
            <strong>🛍️ E-commerce Websites:</strong> Platforms like Amazon &
            eBay use Binary Search for fast product searches.
          </li>
        </ul>
      </>
    ),
  },
];


// ✅ Code Implementations for Binary Search
const pythonCode = `
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

arr = [10, 20, 30, 40, 50, 60, 70, 80]
target = 40
result = binary_search(arr, target)
print(f"Element found at index: {result}" if result != -1 else "Element not found")
`;

const cppCode = `
#include <iostream>
using namespace std;

int binarySearch(int arr[], int size, int target) {
    int left = 0, right = size - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target)
            return mid;
        else if (arr[mid] < target)
            left = mid + 1;
        else
            right = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70, 80};
    int size = sizeof(arr) / sizeof(arr[0]);
    int target = 40;
    int result = binarySearch(arr, size, target);
    
    if (result != -1)
        cout << "Element found at index: " << result << endl;
    else
        cout << "Element not found" << endl;
    
    return 0;
}
`;

const jsCode = `
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

const arr = [10, 20, 30, 40, 50, 60, 70, 80];
const target = 40;
const result = binarySearch(arr, target);
console.log(result !== -1 ? \`Element found at index: \${result}\` : "Element not found");
`;

const javaCode = `
public class BinarySearch {
    public static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target)
                return mid;
            else if (arr[mid] < target)
                left = mid + 1;
            else
                right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50, 60, 70, 80};
        int target = 40;
        int result = binarySearch(arr, target);

        if (result != -1)
            System.out.println("Element found at index: " + result);
        else
            System.out.println("Element not found");
    }
}
`;

const BinaryConcept: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("python");

  const toggleSection = (index: number): void => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 text-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
        Binary Search
      </h1>

      {sections.map((section, index) => (
        <div key={index} className="mb-4">
          <button
            onClick={() => toggleSection(index)}
            className="w-full flex justify-between items-center p-4 bg-gray-800 rounded-lg text-lg font-semibold hover:bg-gray-700 transition"
          >
            {section.title}
            <ExpandMoreIcon
              fontSize="large"
              className={`transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.3 }}
              className="p-4 bg-gray-700 mt-2 rounded-lg"
            >
              {section.content}
            </motion.div>
          )}
        </div>
      ))}

      <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold text-blue-400 mb-4">
          Binary Search Code Implementation
        </h2>

        <div className="flex space-x-4 mb-4">
          {["python", "cpp", "javascript", "java"].map((lang:string) => (
            <button
              key={lang}
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                selectedLanguage === lang
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}
              onClick={() => setSelectedLanguage(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <SyntaxHighlighter
          language={selectedLanguage}
          style={dracula}
          className="rounded-lg"
        >
          {selectedLanguage === "python"
            ? pythonCode
            : selectedLanguage === "cpp"
            ? cppCode
            : selectedLanguage === "javascript"
            ? jsCode
            : javaCode}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default BinaryConcept;
