import React from 'react';

export default function WhatIsPM() {
  return (
    <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
      <p>
        A product manager connects customer problems, business outcomes, and what engineering can ship. You are
        accountable for <strong>why</strong> we build something and <strong>whether</strong> it worked—not for typing
        every line of code.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Discovery:</strong> validate problems before committing to solutions.</li>
        <li><strong>Strategy:</strong> choose where to play and what “good” looks like.</li>
        <li><strong>Execution:</strong> align design, engineering, and go-to-market on a clear outcome.</li>
        <li><strong>Learning:</strong> instrument, ship in slices, and iterate with evidence.</li>
      </ul>
    </div>
  );
}
