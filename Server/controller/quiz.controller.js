const quizModel = require("../model/quiz.model");

const getQuiz = async (req, res) => {}

const getAllQuiz = async (req, res) => {
    try {
        const quiz = await quizModel.find().populate('course');
        res.status(200).json({ success: true, data: quiz, message: 'get successfully' })
    } catch (error) {
        res.status(500).json({ success: false, data: [], message: 'getAll quiz error ' + error.message })
    }
}

const getQuizByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const quizzes = await quizModel.find({ course: courseId, isActive: true });
        res.status(200).json({ success: true, data: quizzes, message: 'get successfully' });
    } catch (error) {
        res.status(500).json({ success: false, data: [], message: 'getQuizByCourse error ' + error.message });
    }
}

const addQuiz = async (req, res) => {
    try {
        const quiz = await quizModel.create(req.body)
        res.status(200).json({ success: true, message: "quiz added successfully", data: quiz });
    } catch (error) {
        res.status(500).json({ success: false, data: [], message: 'add quiz error ' + error.message });
    }
};

const updateQuiz = async (req, res) => {
    try {
        const quizData = await quizModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!quizData) return res.status(404).json({ data: null, message: 'quiz not found' });
        res.status(200).json({ success: true, message: "quiz updated successfully", data: quizData });
    } catch (error) {
        res.status(500).json({ success: false, data: [], message: 'update quiz error ' + error.message });
    }
}

const deleteQuiz = async (req, res) => {
    try {
        const quizData = await quizModel.findByIdAndDelete(req.params.id)
        if (!quizData) return res.status(404).json({ data: null, message: 'quiz not found' });
        res.status(200).json({ success: true, message: "quiz deleted successfully", data: null });
    } catch (error) {
        res.status(500).json({ success: false, data: [], message: 'delete quiz error ' + error.message });
    }
}

module.exports = { getQuiz, getAllQuiz, getQuizByCourse, addQuiz, updateQuiz, deleteQuiz }
