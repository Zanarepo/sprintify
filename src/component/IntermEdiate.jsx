    {/* Introduction to PM Syllabus */}
       {/* 
      <motion.section
        id="introduction"
        className="w-full py-16 px-4 sm:px-6 md:px-8 bg-[var(--bg-color)]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-amber-800 mb-4">
                Introduction to Product Management
              </h2>
              <p className="text-lg text-[var(--text-color)]">
                Build a strong foundation in product management with this comprehensive course covering roles, processes, research, and strategy. Perfect for beginners and aspiring PMs.
              </p>
              <button
                className="mt-6 bg-amber-800 text-white px-6 py-3 rounded-lg hover:bg-amber-900 transition"
                onClick={() => toggleSection('introduction')}
              >
                {openSections.introduction ? 'Hide Syllabus' : 'View Syllabus'}
              </button>
            </div>
           <div className="w-full md:w-1/2 h-[300px]">
  <img
    src="Fundamental.png"
    alt="Fundamental PM"
    className="w-full h-full object-contain rounded-2xl shadow-lg"
  />
</div>

          </div>
          {openSections.introduction && (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              initial="hidden"
              animate="visible"
              variants={sectionVariants}
            >
              {[
                {
                  lesson: 'Lesson 1: Introduction',
                  description: 'Overview of product management roles and responsibilities.',
                  objectives: ['Understand the role of a PM', 'Explore key skills required', 'Introduction to PM frameworks'],
                  takeaways: 'Grasp the fundamentals of product management and its impact on business.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" /></svg>,
                },
                {
                  lesson: 'Lesson 2: Product Development Process',
                  description: 'Learn the stages of developing a product from ideation to launch.',
                  objectives: ['Identify development stages', 'Understand cross-functional roles', 'Map the process flow'],
                  takeaways: 'Ability to outline a product development roadmap.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" /></svg>,
                },
                {
                  lesson: 'Lesson 3: Product Development Lifecycle (PDLC)',
                  description: 'Dive into the PDLC, from discovery to retirement.',
                  objectives: ['Learn PDLC phases', 'Analyze lifecycle management', 'Apply to real-world scenarios'],
                  takeaways: 'Comprehensive understanding of PDLC and its application.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 6v6l4 2" /></svg>,
                },
                {
                  lesson: 'Lesson 4: Customer & Market Research',
                  description: 'Techniques for gathering customer insights and market trends.',
                  objectives: ['Conduct surveys and interviews', 'Analyze market data', 'Identify customer needs'],
                  takeaways: 'Skills to perform effective customer and market research.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" /></svg>,
                },
                {
                  lesson: 'Lesson 5: Product Lifecycle',
                  description: 'Understand the stages of a product’s life from launch to decline.',
                  objectives: ['Explore lifecycle stages', 'Learn lifecycle management strategies', 'Case studies'],
                  takeaways: 'Ability to manage products through their lifecycle.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" /></svg>,
                },
                {
                  lesson: 'Lesson 6: Prioritization Techniques',
                  description: 'Methods to prioritize features and tasks effectively.',
                  objectives: ['Learn frameworks like MoSCoW, RICE', 'Apply prioritization in scenarios', 'Balance trade-offs'],
                  takeaways: 'Practical skills in prioritizing product features.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M5 13h14v-2H5v2zm-2 6h14v-2H3v2zM3 7v2h14V7H3z" /></svg>,
                },
                {
                  lesson: 'Lesson 7: Product Metrics Interactive',
                  description: 'Interactive session on defining and measuring product success metrics.',
                  objectives: ['Identify key metrics', 'Use analytics tools', 'Interpret data'],
                  takeaways: 'Ability to define and track product metrics.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /></svg>,
                },
                {
                  lesson: 'Lesson 8: Framing Product Opportunity',
                  description: 'How to identify and articulate product opportunities.',
                  objectives: ['Learn opportunity frameworks', 'Craft opportunity statements', 'Validate opportunities'],
                  takeaways: 'Skills to frame and validate product opportunities.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l10 20H2L12 2z" /></svg>,
                },
                {
                  lesson: 'Lesson 9: Market Research',
                  description: 'Advanced techniques for competitive and market analysis.',
                  objectives: ['Perform SWOT analysis', 'Analyze competitors', 'Use market research tools'],
                  takeaways: 'In-depth market research capabilities.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" /></svg>,
                },
                {
                  lesson: 'Lesson 10: User Research',
                  description: 'Methods to understand user needs and behaviors.',
                  objectives: ['Conduct user interviews', 'Create personas', 'Map user journeys'],
                  takeaways: 'Ability to conduct effective user research.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z" /></svg>,
                },
                {
                  lesson: 'Lesson 11: Execution Strategy',
                  description: 'Strategies for executing product plans effectively.',
                  objectives: ['Develop execution plans', 'Align teams', 'Manage risks'],
                  takeaways: 'Practical execution strategies for product delivery.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M10 9V5l-7 7 7 7v-4l7-7-7-7z" /></svg>,
                },
                {
                  lesson: 'Lesson 12: Agile',
                  description: 'Introduction to Agile methodologies for product management.',
                  objectives: ['Understand Agile principles', 'Learn Scrum and Kanban', 'Apply Agile in PM'],
                  takeaways: 'Ability to implement Agile in product workflows.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2v20m10-10H2" /></svg>,
                },
                {
                  lesson: 'Lesson 13: PM Workflow',
                  description: 'End-to-end workflow for product managers.',
                  objectives: ['Map PM workflows', 'Integrate tools', 'Optimize processes'],
                  takeaways: 'Streamlined workflow for efficient PM tasks.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l3 3h8l3-3H5z" /></svg>,
                },
                {
                  lesson: 'Lesson 14: Vision Board',
                  description: 'Creating a product vision to align teams and stakeholders.',
                  objectives: ['Craft a vision statement', 'Build a vision board', 'Communicate vision'],
                  takeaways: 'Skills to create and communicate a compelling product vision.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.7 7.6 1 12c1.7 4.4 6 7.5 11 7.5s9.3-3.1 11-7.5C21.3 7.6 17 4.5 12 4.5z" /></svg>,
                },
                {
                  lesson: 'Lesson 15: Impact Effort Matrix',
                  description: 'Using the Impact-Effort Matrix for decision-making.',
                  objectives: ['Learn matrix construction', 'Evaluate tasks', 'Prioritize effectively'],
                  takeaways: 'Ability to use Impact-Effort Matrix for prioritization.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h18v18H3z" /></svg>,
                },
                {
                  lesson: 'Lesson 16: North Star Metrics',
                  description: 'Defining and tracking North Star Metrics for product success.',
                  objectives: ['Identify North Star Metrics', 'Align metrics with goals', 'Track performance'],
                  takeaways: 'Skills to define and monitor critical product metrics.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.2h7.6l-6 4.8 2.3 7.2-6.3-4.8-6.3 4.8 2.3-7.2-6-4.8h7.6z" /></svg>,
                },
                {
                  lesson: 'Lesson 17: Product Strategy, RM, PRD',
                  description: 'Crafting product strategy, roadmaps, and Product Requirements Documents.',
                  objectives: ['Develop a product strategy', 'Create roadmaps', 'Write PRDs'],
                  takeaways: 'Comprehensive skills in strategy and documentation.',
                  icon: <svg className="w-6 h-6 text-amber-800" fill="currentColor" viewBox="0 0 24 24"><path d="M6 2h12v6H6zM6 10h12v6H6z" /></svg>,
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-[var(--card-bg)] p-6 rounded-2xl shadow-lg flex items-start gap-4"
                  variants={cardVariants}
                  custom={idx}
                >
                  <div className="flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-800 mb-2">{item.lesson}</h3>
                    <p className="text-[var(--text-color)] mb-4">{item.description}</p>
                    <h4 className="text-lg font-semibold text-[var(--text-color)]">Objectives:</h4>
                    <ul className="list-disc pl-5 text-[var(--text-color)] mb-4">
                      {item.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                    </ul>
                    <p className="text-[var(--text-color)]"><strong>Key Takeaway:</strong> {item.takeaways}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </motion.section>*/}