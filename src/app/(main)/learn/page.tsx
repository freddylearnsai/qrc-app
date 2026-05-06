"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Badge } from "@/components/ui/badge";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { SUBJECTS } from "@/constants";

// Mock progress data — replace with Firestore
const MOCK_PROGRESS: Record<string, { completed: number; total: number; currentModule: string }> = {
  general: { completed: 12, total: 20, currentModule: "Stoichiometry" },
  organic: { completed: 8, total: 20, currentModule: "Alkene Reactions" },
  inorganic: { completed: 5, total: 18, currentModule: "Coordination Compounds" },
  analytical: { completed: 10, total: 16, currentModule: "Spectrophotometry" },
  physical: { completed: 3, total: 22, currentModule: "Thermodynamics" },
  biochem: { completed: 7, total: 15, currentModule: "Enzyme Kinetics" },
};

export default function LearnPage() {
  return (
    <>
      <Header title="Learn" />
      <div className="flex flex-col gap-md px-md pb-md">
        <p className="text-sm text-outline">
          Continue studying from where you left off
        </p>

        <div className="flex flex-col gap-sm">
          {SUBJECTS.map((subject) => {
            const progress = MOCK_PROGRESS[subject.id];
            const pct = progress
              ? Math.round((progress.completed / progress.total) * 100)
              : 0;

            return (
              <Link key={subject.id} href={`/learn/${subject.slug}`}>
                <Card
                  id={`learn-${subject.slug}`}
                  interactive
                  className="flex items-center gap-md"
                >
                  {/* Color accent bar */}
                  <div
                    className="w-1.5 h-14 rounded-full shrink-0"
                    style={{ backgroundColor: subject.color }}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-bold text-navy truncate">
                        {subject.name}
                      </h3>
                      <Badge variant="subtle" className="shrink-0 ml-2">
                        {pct}%
                      </Badge>
                    </div>

                    <ProgressBar value={pct} size="sm" className="mb-1" />

                    {progress && (
                      <p className="text-caps text-outline truncate">
                        Current: {progress.currentModule} · {progress.completed}/{progress.total}
                      </p>
                    )}
                  </div>

                  <ChevronRightIcon className="w-5 h-5 text-outline shrink-0" />
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
