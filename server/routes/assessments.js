import express from 'express';
import StudentAssessment from '../models/StudentAssessment.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const predictGrade = (data) => {
  const {
    attendance_percentage,
    study_hours_per_week,
    assignment_completion_rate,
    class_engagement_score,
  } = data;

  const normalizedAttendance = (attendance_percentage - 60) / 40;
  const normalizedStudyHours = (study_hours_per_week - 1) / 19;
  const normalizedAssignments = (assignment_completion_rate - 50) / 50;
  const normalizedEngagement = (class_engagement_score - 1) / 9;

  const baseGrade =
    25 * normalizedAttendance +
    30 * normalizedStudyHours +
    25 * normalizedAssignments +
    20 * normalizedEngagement;

  const noise = (Math.random() - 0.5) * 5;
  const grade = Math.max(0, Math.min(100, baseGrade + noise));

  return Math.round(grade * 100) / 100;
};

const classifyGrade = (grade) => {
  if (grade < 50) return 'Fail';
  if (grade < 70) return 'Average';
  if (grade < 90) return 'Good';
  return 'Excellent';
};

router.post('/', protect, async (req, res) => {
  try {
    const { attendance_percentage, study_hours_per_week, assignment_completion_rate, class_engagement_score } = req.body;

    const predicted_grade = predictGrade({
      attendance_percentage,
      study_hours_per_week,
      assignment_completion_rate,
      class_engagement_score,
    });

    const performance_label = classifyGrade(predicted_grade);

    const assessment = new StudentAssessment({
      userId: req.userId,
      attendance_percentage,
      study_hours_per_week,
      assignment_completion_rate,
      class_engagement_score,
      predicted_grade,
      performance_label,
    });

    await assessment.save();

    res.status(201).json({
      success: true,
      assessment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const assessments = await StudentAssessment.find({ userId: req.userId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      assessments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const assessment = await StudentAssessment.findById(req.params.id);

    if (!assessment || assessment.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Assessment not found' });
    }

    res.json({
      success: true,
      assessment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    let assessment = await StudentAssessment.findById(req.params.id);

    if (!assessment || assessment.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Assessment not found' });
    }

    const { attendance_percentage, study_hours_per_week, assignment_completion_rate, class_engagement_score } = req.body;

    const predicted_grade = predictGrade({
      attendance_percentage,
      study_hours_per_week,
      assignment_completion_rate,
      class_engagement_score,
    });

    const performance_label = classifyGrade(predicted_grade);

    assessment = await StudentAssessment.findByIdAndUpdate(
      req.params.id,
      {
        attendance_percentage,
        study_hours_per_week,
        assignment_completion_rate,
        class_engagement_score,
        predicted_grade,
        performance_label,
      },
      { new: true }
    );

    res.json({
      success: true,
      assessment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const assessment = await StudentAssessment.findById(req.params.id);

    if (!assessment || assessment.userId.toString() !== req.userId) {
      return res.status(404).json({ message: 'Assessment not found' });
    }

    await StudentAssessment.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Assessment deleted',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
