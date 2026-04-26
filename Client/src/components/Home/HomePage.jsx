import React, { useState } from 'react';

function HomePage(props) {
     const [activeCategory, setActiveCategory] = useState("All");
    
const courses = [
  {
    id: 1,
    icon: "🚀",
    iconBg: "linear-gradient(135deg, #7c3aed, #a855f7)",
    title: "Modern Web Development",
    desc: "HTML, CSS, JavaScript, React and Node.js — build full-stack web apps from scratch.",
    sections: 8,
    hours: 14,
    quizzes: 32,
    difficulty: "Beginner",
    diffClass: "diff-beginner",
  },
  {
    id: 2,
    icon: "📊",
    iconBg: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
    title: "Data Science Fundamentals",
    desc: "Python, Pandas, data visualization, and statistical analysis for real-world datasets.",
    sections: 10,
    hours: 18,
    quizzes: 40,
    difficulty: "Intermediate",
    diffClass: "diff-intermediate",
  },
  {
    id: 3,
    icon: "🤖",
    iconBg: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    title: "Machine Learning A–Z",
    desc: "Supervised, unsupervised learning, neural networks, and deploying ML models.",
    sections: 12,
    hours: 22,
    quizzes: 50,
    difficulty: "Advanced",
    diffClass: "diff-advanced",
  },
  {
    id: 4,
    icon: "🎨",
    iconBg: "linear-gradient(135deg, #10b981, #34d399)",
    title: "UI/UX Design Principles",
    desc: "Figma, design systems, user research, prototyping, and accessibility best practices.",
    sections: 6,
    hours: 10,
    quizzes: 24,
    difficulty: "Beginner",
    diffClass: "diff-beginner",
  },
];
const categories = [
  "All",
  "Web Development",
  "Data Science",
  "Machine Learning",
  "Design",
  "Cybersecurity",
  "Cloud",
];
const stats = [
  { num: "12K+", label: "Active Learners" },
  { num: "48+", label: "Premium Courses" },
  { num: "320+", label: "Quiz Questions" },
  { num: "96%", label: "Satisfaction Rate" },
];
    return (
         <div className="qm-root">
    
      <section className="qm-hero">
        <div className="qm-hero-badge">🚀 Learn · Quiz · Master</div>
        <h1>
          Master New <span>Skills</span>
        </h1>
        <p>
          Select a premium course to dive into expertly crafted sections and
          test your knowledge through interactive quizzes.
        </p>
        <div className="qm-hero-cta">
          <button className="qm-btn-primary">Browse Courses</button>
          <button className="qm-btn-outline">How it Works</button>
        </div>
      </section>

      {/* STATS */}
      <div className="qm-stats">
        {stats.map((s) => (
          <div className="qm-stat" key={s.label}>
            <div className="qm-stat-num">{s.num}</div>
            <div className="qm-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section className="qm-categories">
        <div className="qm-section-title">Browse by Topic</div>
        <div className="qm-cat-chips">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`qm-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="qm-courses">
        <div className="qm-section-header">
          <div className="qm-section-title">Available Courses</div>
          <div className="qm-course-count">{courses.length} Courses Found</div>
        </div>
        <div className="qm-courses-grid">
          {courses.map((course) => (
            <div className="qm-course-card" key={course.id}>
              <div className="qm-card-top">
                <div
                  className="qm-card-icon"
                  style={{ background: course.iconBg }}
                >
                  {course.icon}
                </div>
                <div className="qm-card-title">{course.title}</div>
              </div>
              <div className="qm-card-desc">{course.desc}</div>
              <div className="qm-card-meta">
                <span className="qm-meta-tag">📚 {course.sections} Sections</span>
                <span className="qm-meta-tag">⏱ {course.hours}h</span>
                <span className="qm-meta-tag">🧠 {course.quizzes} Quizzes</span>
              </div>
              <div className="qm-card-footer">
                <span className={`qm-difficulty ${course.diffClass}`}>
                  {course.difficulty}
                </span>
                <button className="qm-btn-start">Start →</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
    );
}

export default HomePage;