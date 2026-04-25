'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Clock, Target, CheckCircle } from 'lucide-react';

const STORAGE_KEY = 'tpm_course_completed_weeks';

const TPMCourseSyllabus = () => {
    const [expandedWeek, setExpandedWeek] = useState(null);

    // Load completed weeks from localStorage (set of week ids)
    const [completedWeeks, setCompletedWeeks] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? new Set(JSON.parse(saved)) : new Set();
        } catch {
            return new Set();
        }
    });

    // Persist to localStorage whenever completedWeeks changes
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedWeeks]));
    }, [completedWeeks]);

    const toggleComplete = (e, id) => {
        e.stopPropagation(); // don't trigger expand/collapse
        setCompletedWeeks(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const weeks = [
        {
            id: 1,
            title: "Week 1: Databases – SQL Tables, Joins, FK, PK",
            duration: "6–8 hours",
            color: "bg-blue-600",
            topics: [
                "Relational Database Basics",
                "SQL Tables & Data Types",
                "Primary Key (PK) & Foreign Key (FK)",
                "Basic SQL Queries (CRUD)",
                "SQL Joins (INNER, LEFT)"
            ],
            objectives: "Understand data structure and communicate effectively with engineers",
            task: "Create 3–4 related tables with PK/FK and write basic JOIN queries"
        },
        {
            id: 2,
            title: "Week 2: Entity Relationship Diagrams (ERD)",
            duration: "5–7 hours",
            color: "bg-purple-600",
            topics: [
                "What is an ERD?",
                "Entities, Attributes & Relationships",
                "Reading & Creating ERDs"
            ],
            objectives: "Translate product features into clear data models",
            task: "Build an ERD for a chosen feature (e.g., E-commerce or Task App)"
        },
        {
            id: 3,
            title: "Week 3: APIs",
            duration: "6–8 hours",
            color: "bg-green-600",
            topics: [
                "What is an API?",
                "REST Methods (GET, POST, PUT, DELETE)",
                "Endpoints, JSON, Requests & Responses",
                "API Authentication Basics",
                "Common API Use Cases"
            ],
            objectives: "Write clear API requirements and review documentation",
            task: "Document 6–8 API endpoints for one feature"
        },
        {
            id: 4,
            title: "Week 4: Product Strategy + Jira",
            duration: "7–9 hours",
            color: "bg-amber-600",
            topics: [
                "Product Vision, Strategy Basics & PRD",
                "Jira Fundamentals",
                "Epics, User Stories & Tasks",
                "Sprint Planning Basics"
            ],
            objectives: "Create strategy documents and manage work in Jira",
            task: "Draft a one-page strategy + build a sample Jira backlog"
        },
        {
            id: 5,
            title: "Week 5: Product Development Wikis",
            duration: "5–6 hours",
            color: "bg-rose-600",
            topics: [
                "Importance of Documentation",
                "Structuring Product Wikis",
                "Key Pages (PRD, Architecture, Glossary)",
                "Best Practices for Team Knowledge Sharing"
            ],
            objectives: "Create and maintain living product documentation",
            task: "Build a basic Product Wiki (Notion/Confluence/GitHub)"
        },
        {
            id: 6,
            title: "Week 6: Technical Concepts",
            duration: "6–8 hours",
            color: "bg-cyan-600",
            topics: [
                "Frontend vs Backend",
                "MVC Pattern",
                "Monolith vs Microservices",
                "System Architecture Basics",
                "Technical Trade-offs"
            ],
            objectives: "Speak the language of engineers confidently",
            task: "Compare Monolith vs Microservices + list common trade-offs"
        },
        {
            id: 7,
            title: "Week 7: GitHub, Load Balancing, Microservices & Architecture",
            duration: "7–9 hours",
            color: "bg-indigo-600",
            topics: [
                "GitHub Basics (Repos, PRs, Branches)",
                "Load Balancing Concepts",
                "Microservices Overview",
                "System Architecture",
                "Basic Coding Concepts for PMs"
            ],
            objectives: "Collaborate better with engineering teams",
            task: "Create a GitHub repo + draw a simple system architecture"
        },
        {
            id: 8,
            title: "Week 8: Project",
            duration: "10–12 hours",
            color: "bg-emerald-600",
            topics: [
                "Combine all previous weeks",
                "Full Product Documentation Package",
                "ERD + APIs + Strategy + Wiki",
                "System Architecture + GitHub",
                "Final Presentation"
            ],
            objectives: "Demonstrate end-to-end TPM technical skills",
            task: "Deliver a complete mini product documentation package"
        }
    ];

    const toggleWeek = (id) => {
        setExpandedWeek(expandedWeek === id ? null : id);
    };

    const total = weeks.length;
    const done = completedWeeks.size;
    const progressPct = Math.round((done / total) * 100);
    const allDone = done === total;

    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">

            {/* ── HEADER ── */}
            <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                    8-Week Technical Product Management Cohort
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    A practical, hands-on syllabus designed for Technical Product Managers
                </p>
                <div className="inline-flex items-center gap-2 mt-4 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
                    <Clock className="w-4 h-4" /> Beginner Friendly
                </div>
            </div>

            {/* ── PROGRESS TRACKER ── */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-8">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <CheckCircle className={`w-5 h-5 ${allDone ? 'text-emerald-500' : 'text-gray-300'}`} />
                        <span className="font-semibold text-gray-800 text-sm sm:text-base">
                            Course Progress
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gray-900">{done}</span>
                        <span className="text-gray-400 font-medium">/ {total}</span>
                        <span className="text-sm text-gray-500 ml-1">weeks completed</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{
                            width: `${progressPct}%`,
                            background: allDone
                                ? 'linear-gradient(90deg, #10b981, #059669)'
                                : 'linear-gradient(90deg, #f59e0b, #d97706)',
                        }}
                    />
                </div>

                <div className="flex justify-between mt-2 text-xs text-gray-400">
                    <span>0%</span>
                    <span className={`font-semibold ${allDone ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {progressPct}% {allDone ? '🎉 All Done!' : 'complete'}
                    </span>
                    <span>100%</span>
                </div>
            </div>

            {/* ── WEEK CARDS ── */}
            <div className="space-y-4">
                {weeks.map((week) => {
                    const isComplete = completedWeeks.has(week.id);
                    const isExpanded = expandedWeek === week.id;

                    return (
                        <div
                            key={week.id}
                            className={`bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${
                                isComplete ? 'border-emerald-300' : 'border-gray-200'
                            }`}
                        >
                            {/* Week Header */}
                            <div
                                onClick={() => toggleWeek(week.id)}
                                className={`flex items-center justify-between p-5 sm:p-6 cursor-pointer transition-colors ${
                                    isComplete ? 'hover:bg-emerald-50 bg-emerald-50/40' : 'hover:bg-gray-50'
                                }`}
                            >
                                <div className="flex items-center gap-4">
                                    {/* Week number badge */}
                                    <div className={`w-10 h-10 flex items-center justify-center text-white font-bold rounded-xl flex-shrink-0 ${week.color}`}>
                                        {isComplete ? <CheckCircle className="w-5 h-5" /> : week.id}
                                    </div>

                                    <div>
                                        <h3 className={`text-base sm:text-lg font-semibold ${isComplete ? 'text-emerald-800' : 'text-gray-900'}`}>
                                            {week.title}
                                        </h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{week.duration}</span>
                                            {isComplete && (
                                                <span className="ml-2 text-emerald-600 font-medium text-xs bg-emerald-100 px-2 py-0.5 rounded-full">
                                                    ✓ Completed
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 flex-shrink-0">
                                    {/* ── Mark Complete Button ── */}
                                    <button
                                        onClick={(e) => toggleComplete(e, week.id)}
                                        title={isComplete ? 'Mark as incomplete' : 'Mark as complete'}
                                        className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 focus:outline-none ${
                                            isComplete
                                                ? 'bg-emerald-500 text-white border-emerald-500 hover:bg-emerald-600'
                                                : 'bg-white text-gray-500 border-gray-300 hover:border-emerald-400 hover:text-emerald-600'
                                        }`}
                                    >
                                        <CheckCircle className="w-3.5 h-3.5" />
                                        <span className="hidden sm:inline">
                                            {isComplete ? 'Done' : 'Mark done'}
                                        </span>
                                    </button>

                                    {/* Expand chevron */}
                                    {isExpanded
                                        ? <ChevronUp className="w-5 h-5 text-gray-400" />
                                        : <ChevronDown className="w-5 h-5 text-gray-400" />
                                    }
                                </div>
                            </div>

                            {/* Expanded Content */}
                            {isExpanded && (
                                <div className="px-5 sm:px-6 pb-6 border-t border-gray-100 pt-5 bg-gray-50">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {/* Topics */}
                                        <div>
                                            <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                                <Target className="w-4 h-4" /> Key Topics
                                            </h4>
                                            <ul className="space-y-2">
                                                {week.topics.map((topic, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                                                        <CheckCircle className="w-4 h-4 mt-0.5 text-green-500 flex-shrink-0" />
                                                        {topic}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Objectives & Task */}
                                        <div className="md:col-span-2 space-y-6">
                                            <div>
                                                <h4 className="font-semibold text-gray-700 mb-2">Learning Objectives</h4>
                                                <p className="text-gray-600 leading-relaxed">{week.objectives}</p>
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-700 mb-2">Weekly Task</h4>
                                                <div className="bg-white p-4 rounded-xl border border-gray-200 text-gray-700 text-sm">
                                                    {week.task}
                                                </div>
                                            </div>

                                            {/* Inline complete toggle inside expanded view */}
                                            <button
                                                onClick={(e) => toggleComplete(e, week.id)}
                                                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                                                    isComplete
                                                        ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                                                        : 'bg-gray-100 text-gray-700 hover:bg-emerald-100 hover:text-emerald-700 border border-dashed border-gray-300'
                                                }`}
                                            >
                                                <CheckCircle className="w-4 h-4" />
                                                {isComplete ? 'Week completed — click to undo' : 'Mark this week as complete'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* ── FOOTER ── */}
            <div className="text-center mt-12 text-sm text-gray-500">
                {allDone
                    ? '🎉 Congratulations! You have completed all 8 weeks of the TPM Cohort.'
                    : `Complete all weeks + submit the Capstone Project to finish the course`
                }
            </div>
        </div>
    );
};

export default TPMCourseSyllabus;