import React, { useEffect, useState, useMemo } from 'react';
import { toast } from 'react-toastify';
import { fundamentalLessons } from './lessonConfig';

export default function FundamentalPMDashboard() {
  const [activeLesson, setActiveLesson] = useState(null);
  const [showIntro, setShowIntro] = useState(true);

  const lessons = useMemo(
    () =>
      fundamentalLessons.map((l) => ({
        ...l,
        element: <l.component key={l.id} />,
      })),
    []
  );

  useEffect(() => {
    toast.info('Fundamental PM: core concepts in one place.', {
      toastId: 'fundamental-pm-welcome',
      theme: 'light',
      style: { background: '#e0e7ff', color: '#1f2937' },
    });
  }, []);

  const handleLessonClick = (lesson) => {
    setActiveLesson(lesson);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToOverview = () => {
    setActiveLesson(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col mt-16">
      {activeLesson && (
        <button
          type="button"
          onClick={handleBackToOverview}
          className="fixed mt-6 left-4 z-50 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white px-3 py-1 rounded-lg transition duration-300 text-sm hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Back to overview"
        >
          ⬅️ Back
        </button>
      )}

      {!activeLesson && (
        <header className="mb-8 border-b border-indigo-100 flex-1">
          <div className="flex justify-between items-center m-4 bg-gradient-to-r from-indigo-50 to-slate-100 rounded-lg p-3">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center text-slate-800">
              <span className="mr-2 text-2xl" aria-hidden>
                ◆
              </span>
              Fundamental Product Management
            </h1>
            <button
              type="button"
              onClick={() => setShowIntro((v) => !v)}
              className="text-indigo-700 hover:text-indigo-900 text-sm sm:text-base"
              aria-expanded={showIntro}
            >
              {showIntro ? 'Hide' : 'Show'}
            </button>
          </div>
          <div
            className={`transition-all duration-500 overflow-hidden ${showIntro ? 'max-h-max' : 'max-h-0'}`}
          >
            <div className="m-4 bg-white p-4 sm:p-6 rounded-lg shadow-md border border-indigo-100 text-center">
              <p className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto">
                A focused track on the essentials: the PM role, discovery, metrics, prioritization, and stakeholder
                alignment. Add interactive modules under <code className="text-indigo-800 bg-indigo-50 px-1 rounded">src/FundamentalPM</code> as you grow the course.
              </p>
            </div>
            <div className="m-4 max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lessons.map((lesson) => (
                  <article
                    key={lesson.id}
                    className="p-4 sm:p-6 bg-white rounded-lg shadow-md border border-indigo-100 hover:scale-[1.02] transition-transform duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <span className={`text-3xl sm:text-4xl ${lesson.iconColor} mr-3`} aria-hidden>
                        {lesson.icon}
                      </span>
                      <h2 className="text-lg sm:text-xl font-semibold text-slate-800">
                        {lesson.id}. {lesson.title}
                      </h2>
                    </div>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{lesson.description}</p>
                    <button
                      type="button"
                      onClick={() => handleLessonClick(lesson)}
                      className="mt-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white px-4 py-2 rounded-lg transition duration-300 text-sm sm:text-base hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      Open lesson
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </header>
      )}

      {activeLesson && (
        <section className="m-4 max-w-7xl mx-auto flex-1 pb-12">
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md border border-indigo-100">
            <div className="flex items-center mb-4">
              <span className={`text-3xl sm:text-4xl ${activeLesson.iconColor} mr-3`} aria-hidden>
                {activeLesson.icon}
              </span>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800">{activeLesson.title}</h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">{activeLesson.description}</p>
            {activeLesson.element}
          </div>
        </section>
      )}
    </div>
  );
}
