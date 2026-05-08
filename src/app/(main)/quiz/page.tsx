"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { SUBJECTS, QUIZ_ITEM_COUNTS } from "@/constants";

export default function QuizPage() {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [itemCount, setItemCount] = useState<number>(20);

  function toggleSubject(id: string) {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  function handleStart() {
    // TODO: Create quiz session in Firestore and navigate to /quiz/[sessionId]
    alert(`Starting quiz: ${itemCount} items from ${selectedSubjects.length} subjects`);
  }

  return (
    <>
      <Header title="Take a Quiz" />
      <div className="flex flex-col gap-lg px-md pb-md">
        {/* Number of Items */}
        <Card id="quiz-item-count">
          <h2 className="text-h3 text-black mb-md">Number of Items</h2>
          <div className="flex flex-wrap gap-sm">
            {QUIZ_ITEM_COUNTS.map((count) => (
              <Chip
                key={count}
                id={`quiz-count-${count}`}
                label={`${count}`}
                active={itemCount === count}
                onClick={() => setItemCount(count)}
              />
            ))}
          </div>
        </Card>

        {/* Subject Selection */}
        <Card id="quiz-subjects">
          <div className="flex items-center justify-between mb-md">
            <h2 className="text-h3 text-black">Subjects</h2>
            <button
              id="quiz-select-all"
              type="button"
              onClick={() =>
                setSelectedSubjects(
                  selectedSubjects.length === SUBJECTS.length
                    ? []
                    : SUBJECTS.map((s) => s.id)
                )
              }
              className="text-sm text-brand font-bold hover:text-brand-dark transition-colors duration-fast"
            >
              {selectedSubjects.length === SUBJECTS.length ? "Deselect All" : "Select All"}
            </button>
          </div>
          <div className="flex flex-wrap gap-sm">
            {SUBJECTS.map((subject) => (
              <Chip
                key={subject.id}
                id={`quiz-subject-${subject.id}`}
                label={subject.name}
                active={selectedSubjects.includes(subject.id)}
                onClick={() => toggleSubject(subject.id)}
              />
            ))}
          </div>
        </Card>

        {/* Summary & Start */}
        <Card id="quiz-summary" className="flex flex-col gap-md">
          <div className="flex justify-between text-sm">
            <span className="text-outline">Items</span>
            <span className="font-bold text-black">{itemCount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-outline">Subjects</span>
            <span className="font-bold text-black">
              {selectedSubjects.length === 0
                ? "None selected"
                : `${selectedSubjects.length} selected`}
            </span>
          </div>
          <Button
            id="quiz-start-btn"
            onClick={handleStart}
            disabled={selectedSubjects.length === 0}
            className="w-full"
          >
            Start Quiz
          </Button>
        </Card>
      </div>
    </>
  );
}
