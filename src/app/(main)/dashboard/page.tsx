"use client";

import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Badge } from "@/components/ui/badge";
import { SUBJECTS } from "@/constants";

// Mock data — replace with Firestore hooks
const MOCK_STATS = {
  qScore: 72,
  quizzesTaken: 24,
  averageScore: 78,
};

const MOCK_SUBJECT_PROGRESS = SUBJECTS.map((s, i) => ({
  ...s,
  completed: [12, 8, 5, 10, 3, 7][i] ?? 0,
  total: 20,
}));

function QScoreRing({ score }: { score: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="160" height="160" viewBox="0 0 160 160" className="-rotate-90">
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke="#e5e8eb"
          strokeWidth="12"
        />
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke="#FD4834"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-h1 text-brand font-extrabold">{score}</span>
        <span className="text-caps text-outline uppercase tracking-wider">QScore</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" />
      <div className="flex flex-col gap-lg px-md pb-md">
        {/* QScore Hero */}
        <Card id="qscore-card" className="flex flex-col items-center py-8 gap-2">
          <QScoreRing score={MOCK_STATS.qScore} />
          <p className="text-sm text-outline mt-2">Your exam readiness score</p>
        </Card>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-md">
          <Card id="stat-quizzes" className="flex flex-col items-center gap-1 py-4">
            <span className="text-h2 text-navy font-bold">{MOCK_STATS.quizzesTaken}</span>
            <span className="text-caps text-outline">Quizzes Taken</span>
          </Card>
          <Card id="stat-average" className="flex flex-col items-center gap-1 py-4">
            <span className="text-h2 text-navy font-bold">{MOCK_STATS.averageScore}%</span>
            <span className="text-caps text-outline">Average Score</span>
          </Card>
        </div>

        {/* Subject Progress */}
        <section>
          <h2 className="text-h3 text-navy mb-md">Subject Progress</h2>
          <div className="flex flex-col gap-sm">
            {MOCK_SUBJECT_PROGRESS.map((subject) => {
              const pct = Math.round((subject.completed / subject.total) * 100);
              return (
                <Card key={subject.id} id={`progress-${subject.slug}`} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-navy">{subject.name}</span>
                    <Badge variant="subtle">{pct}%</Badge>
                  </div>
                  <ProgressBar value={pct} size="sm" />
                  <span className="text-caps text-outline">
                    {subject.completed}/{subject.total} modules
                  </span>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
