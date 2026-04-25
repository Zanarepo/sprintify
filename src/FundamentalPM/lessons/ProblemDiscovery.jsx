import React from 'react';

export default function ProblemDiscovery() {
  return (
    <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
      <p>
        Strong PM work starts with a crisp problem statement: who struggles, in what context, and why it matters now.
        Solutions are hypotheses; problems are the ground truth you keep returning to.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Talk to users and review support, analytics, and sales feedback for patterns.</li>
        <li>Separate <strong>symptoms</strong> (e.g. “churn went up”) from <strong>root causes</strong>.</li>
        <li>Write opportunities as “We believe [user] struggles to [job] because [insight].”</li>
        <li>Time-box discovery; pair qualitative depth with lightweight quantitative checks.</li>
      </ul>
    </div>
  );
}
