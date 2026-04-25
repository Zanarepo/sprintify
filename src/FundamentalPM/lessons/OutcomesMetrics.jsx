import React from 'react';

export default function OutcomesMetrics() {
  return (
    <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
      <p>
        Metrics should reflect outcomes users and the business care about—not vanity counts. Pick a small set of
        leading indicators you can move this quarter and lagging indicators that prove durable value.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>North Star:</strong> one metric that captures delivered value (e.g. weekly active users completing a key action).</li>
        <li><strong>Input metrics:</strong> funnel steps, activation, retention cohorts—signals you can instrument early.</li>
        <li><strong>Guardrails:</strong> quality, cost, support load—so growth does not break the experience.</li>
        <li>Define the decision each metric drives; if it does not change behavior, drop or demote it.</li>
      </ul>
    </div>
  );
}
