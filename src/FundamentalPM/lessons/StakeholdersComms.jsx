import React from 'react';

export default function StakeholdersComms() {
  return (
    <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
      <p>
        PMs work through influence: executives need clarity on bets and risk; engineering needs problem context and
        stable priorities; design needs user truth; go-to-market needs a coherent narrative.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Share the same one-pager: problem, proposed approach, success metrics, and open questions.</li>
        <li>Run reviews as decisions, not readouts—prep options and a recommendation.</li>
        <li>Manage expectations with “now / next / later” and explicit tradeoffs.</li>
        <li>Escalate early on misalignment, dependencies, or scope that threatens the outcome.</li>
      </ul>
    </div>
  );
}
