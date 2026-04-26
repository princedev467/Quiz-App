const express=require('express')
const router=express.Router()

const quizRoutes=require('./quiz.routes');
const quizcontentRoutes=require('./quizContent.routes');
const userRoutes=require('./users.routes');
const courseRoutes=require('./course.routes');
const sectionRoutes=require('./section.routes');

router.use('/User',userRoutes);
router.use('/quiz',quizRoutes);
router.use('/quiz_content',quizcontentRoutes);
router.use('/course',courseRoutes);
router.use('/section',sectionRoutes);

module.exports=router