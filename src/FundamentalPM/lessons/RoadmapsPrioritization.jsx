import React from 'react';

export default function RoadmapsPrioritization() {
  return (
    <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
      <p>
        A roadmap is a story of priorities and bets, not a fixed Gantt chart. It communicates direction, tradeoffs, and
        what you are <em>not</em> doing so teams can align without false precision on distant dates.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Frame initiatives as outcomes (“improve activation in first session”) not output lists.</li>
        <li>Use frameworks (RICE, ICE, value vs. effort) to compare options—then add judgment and strategy.</li>
        <li>Sequence for learning: ship thin slices that reduce the biggest risks first.</li>
        <li>Revisit often; say no with a clear rationale tied to strategy and capacity.</li>
      </ul>
    </div>
  );
}
