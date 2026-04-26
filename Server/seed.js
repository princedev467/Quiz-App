require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./model/course.model");
const Quiz = require("./model/quiz.model");
const QuizContent = require("./model/quiz.content");

const MONGODB_URL = process.env.MONGODB_URL || "mongodb+srv://princemovaliya:Prince476p@cluster0.tqzwe68.mongodb.net/lmsQuizApp";

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to MongoDB for seeding...");

    // Clear existing data (Optional: Uncomment if you want to start fresh)
    // await Course.deleteMany({});
    // await Quiz.deleteMany({});
    // await QuizContent.deleteMany({});
    
    // Create Courses
    const course1 = await Course.create({
      name: "Modern Web Development",
      description: "Learn HTML, CSS, JavaScript, and React from scratch.",
      week: 12,
      isActive: true
    });

    const course2 = await Course.create({
      name: "Data Science Fundamentals",
      description: "Introduction to Python, Pandas, and Machine Learning.",
      week: 8,
      isActive: true
    });

    console.log("Courses created successfully!");

    // Create Sections (Quizzes)
    const section1 = await Quiz.create({
      course: course1._id,
      name: "HTML & CSS Basics",
      TotalMarks: 20,
      isActive: true
    });

    const section2 = await Quiz.create({
      course: course1._id,
      name: "JavaScript Fundamentals",
      TotalMarks: 30,
      isActive: true
    });

    const section3 = await Quiz.create({
      course: course2._id,
      name: "Python Crash Course",
      TotalMarks: 25,
      isActive: true
    });

    console.log("Sections created successfully!");

    // Create Questions (Quiz Content)
    const questions = [
      {
        quiz: section1._id,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "None of these"],
        correctAnswer: "Hyper Text Markup Language",
        isActive: true
      },
      {
        quiz: section1._id,
        question: "Which property is used in CSS to change the background color?",
        options: ["color", "bgcolor", "background-color", "bg-color"],
        correctAnswer: "background-color",
        isActive: true
      },
      {
        quiz: section2._id,
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!--", "/*", "##"],
        correctAnswer: "//",
        isActive: true
      },
      {
        quiz: section2._id,
        question: "What is the output of 'typeof null' in JavaScript?",
        options: ["null", "undefined", "object", "string"],
        correctAnswer: "object",
        isActive: true
      },
      {
        quiz: section3._id,
        question: "Which of these is a valid variable name in Python?",
        options: ["1variable", "_variable", "var-name", "var name"],
        correctAnswer: "_variable",
        isActive: true
      }
    ];

    await QuizContent.insertMany(questions);
    console.log("Questions created successfully!");

    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
