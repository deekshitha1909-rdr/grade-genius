import mongoose from 'mongoose';

const studentAssessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    attendance_percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    study_hours_per_week: {
      type: Number,
      required: true,
      min: 0,
      max: 168,
    },
    assignment_completion_rate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    class_engagement_score: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    predicted_grade: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    performance_label: {
      type: String,
      enum: ['Fail', 'Average', 'Good', 'Excellent'],
      required: true,
    },
  },
  { timestamps: true }
);

const StudentAssessment = mongoose.model('StudentAssessment', studentAssessmentSchema);

export default StudentAssessment;
