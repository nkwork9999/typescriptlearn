// components.tsx - All components

import React from "react";
import { Lesson } from "./content";

// Navigation bar
interface NavbarProps {
  title: string;
}

export const Navbar: React.FC<NavbarProps> = ({ title }) => (
  <nav className="border-b border-gray-800 sticky top-0 bg-gray-950/95 backdrop-blur z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">📘</span>
            {title}
          </h1>
        </div>
      </div>
    </div>
  </nav>
);

// Hero section
interface HeroSectionProps {
  title: string;
  subtitle: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
}) => (
  <div className="mb-12">
    <h1 className="text-5xl font-bold mb-4">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
        {title}
      </span>
    </h1>
    <p className="text-gray-400 text-lg">{subtitle}</p>
  </div>
);

// Category tabs
interface CategoryTabsProps {
  categories: Array<{ id: string; name: string; color: string }>;
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => (
  <div className="mb-8 border-b border-gray-800">
    <div className="flex gap-8">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.id)}
          className={`pb-4 text-sm font-medium transition-colors ${
            activeCategory === cat.id
              ? "text-white border-b-2 border-blue-500"
              : "text-gray-400 hover:text-white"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  </div>
);

// Lesson card
interface LessonCardProps {
  lesson: Lesson;
  onClick: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onClick }) => (
  <div
    className="bg-gray-900 rounded-xl p-6 cursor-pointer hover:transform hover:scale-105 transition-all duration-300 border border-gray-800 hover:border-gray-600"
    onClick={onClick}
  >
    <div className="h-32 bg-gray-950 rounded-lg mb-4 flex items-center justify-center p-4">
      {lesson.preview}
    </div>
    <h3 className="text-white font-bold text-lg mb-2">{lesson.title}</h3>
    <p className="text-gray-400 text-sm mb-3">{lesson.description}</p>
    <div className="flex items-center justify-between">
      <span
        className={`text-xs px-3 py-1 rounded bg-gradient-to-r ${lesson.color} text-white`}
      >
        {lesson.category}
      </span>
      <span className="text-xs text-gray-500">
        {lesson.difficulty === "beginner" && "Beginner"}
        {lesson.difficulty === "intermediate" && "Intermediate"}
        {lesson.difficulty === "advanced" && "Advanced"}
      </span>
    </div>
  </div>
);

// Code editor
interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  readOnly?: boolean;
  showSolution: boolean;
  onToggleSolution: () => void;
  onReset: () => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  onChange,
  readOnly = false,
  showSolution,
  onToggleSolution,
  onReset,
}) => (
  <div>
    <h3 className="text-white font-bold mb-3 flex items-center justify-between">
      <span>Code Editor</span>
      <div className="flex gap-2">
        <button
          onClick={onToggleSolution}
          className="text-xs px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded transition"
        >
          {showSolution ? "Back to Problem" : "Show Solution"}
        </button>
        <button
          onClick={onReset}
          className="text-xs px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded transition"
        >
          Reset
        </button>
      </div>
    </h3>
    <textarea
      value={code}
      onChange={(e) => onChange(e.target.value)}
      readOnly={readOnly}
      className="w-full h-64 bg-gray-950 text-gray-300 p-4 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
      spellCheck={false}
    />
  </div>
);

// Output panel
interface OutputPanelProps {
  output: { type: string; message: string } | null;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ output }) => (
  <div>
    <h3 className="text-white font-bold mb-3">Output</h3>
    <div className="bg-gray-950 rounded-lg p-4 h-64 overflow-y-auto">
      {output ? (
        <div
          className={
            output.type === "error" ? "text-red-400" : "text-green-400"
          }
        >
          <pre className="whitespace-pre-wrap font-mono text-sm">
            {output.message}
          </pre>
        </div>
      ) : (
        <div className="text-gray-500 text-sm">
          Results will be displayed here when you run the code
        </div>
      )}
    </div>
  </div>
);

// Explanation panel
interface ExplanationPanelProps {
  explanation: string;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  explanation,
}) => (
  <div className="mt-6">
    <h3 className="text-white font-bold mb-3">Explanation</h3>
    <div className="bg-gray-800 rounded-lg p-4">
      <p className="text-gray-300 text-sm leading-relaxed">{explanation}</p>
    </div>
  </div>
);

// Lesson modal
interface LessonModalProps {
  lesson: Lesson | null;
  userCode: string;
  showSolution: boolean;
  output: { type: string; message: string } | null;
  onClose: () => void;
  onCodeChange: (code: string) => void;
  onToggleSolution: () => void;
  onReset: () => void;
  onRunCode: () => void;
}

export const LessonModal: React.FC<LessonModalProps> = ({
  lesson,
  userCode,
  showSolution,
  output,
  onClose,
  onCodeChange,
  onToggleSolution,
  onReset,
  onRunCode,
}) => {
  if (!lesson) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className={`p-6 bg-gradient-to-r ${lesson.color} rounded-t-xl`}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {lesson.title}
              </h2>
              <p className="text-white/90">{lesson.description}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white/20 rounded-lg p-2 transition"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <CodeEditor
                code={showSolution ? lesson.solution : userCode}
                onChange={onCodeChange}
                readOnly={showSolution}
                showSolution={showSolution}
                onToggleSolution={onToggleSolution}
                onReset={onReset}
              />
              <button
                onClick={onRunCode}
                className="mt-4 w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition"
              >
                ▶ Run Code
              </button>
            </div>

            <div>
              <OutputPanel output={output} />
              <ExplanationPanel explanation={lesson.explanation} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Learning tips section
export const TipsSection: React.FC = () => (
  <div className="mt-16 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-8 border border-blue-500/20">
    <h2 className="text-2xl font-bold text-white mb-4">💡 Learning Tips</h2>
    <ul className="text-gray-300 space-y-2">
      <li>• First, run the code to check how it works</li>
      <li>• Read error messages carefully to understand what the problem is</li>
      <li>
        • It's important to think for yourself before viewing the solution
      </li>
      <li>• Try modifying the code to see how it behaves</li>
    </ul>
  </div>
);
