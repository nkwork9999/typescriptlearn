// page.tsx - Main Page

"use client";

import React, { useState } from "react";
import { lessons, categories, type Lesson } from "./data";
import {
  Navbar,
  HeroSection,
  CategoryTabs,
  LessonCard,
  LessonModal,
  TipsSection,
} from "./components";

export default function TypeScriptLearningPage() {
  const [activeCategory, setActiveCategory] = useState("basics");
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [userCode, setUserCode] = useState("");
  const [output, setOutput] = useState<{
    type: string;
    message: string;
  } | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  // Filter lessons
  const filteredLessons = lessons.filter(
    (lesson) => lesson.category === activeCategory
  );

  // Lesson selection handler
  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setUserCode(lesson.code);
    setOutput(null);
    setShowSolution(false);
  };

  // Close modal
  const handleCloseModal = () => {
    setSelectedLesson(null);
  };

  // Reset code
  const handleReset = () => {
    if (selectedLesson) {
      setUserCode(selectedLesson.code);
      setOutput(null);
    }
  };

  // Toggle solution display
  const handleToggleSolution = () => {
    setShowSolution(!showSolution);
  };

  // Execute code
  const runCode = (code: string) => {
    setOutput(null);

    try {
      // Capture console.log
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        logs.push(args.map((arg) => String(arg)).join(" "));
      };

      // Execute code (sandboxing required in production)
      eval(code);

      console.log = originalLog;

      setOutput({
        type: "success",
        message: logs.join("\n") || "Code executed successfully!",
      });
    } catch (error: any) {
      setOutput({
        type: "error",
        message: error.message,
      });
    }
  };

  const handleRunCode = () => {
    const codeToRun =
      showSolution && selectedLesson ? selectedLesson.solution : userCode;
    runCode(codeToRun);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar title="TypeScript Learning Site" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <HeroSection
          title="Learn TypeScript in Your Browser"
          subtitle="No setup required! Learn type-safe coding through interactive exercises"
        />

        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onClick={() => handleLessonSelect(lesson)}
            />
          ))}
        </div>

        <TipsSection />
      </main>

      <LessonModal
        lesson={selectedLesson}
        userCode={userCode}
        showSolution={showSolution}
        output={output}
        onClose={handleCloseModal}
        onCodeChange={setUserCode}
        onToggleSolution={handleToggleSolution}
        onReset={handleReset}
        onRunCode={handleRunCode}
      />
    </div>
  );
}
