export function predictGrade(data) {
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
}

export function classifyGrade(grade) {
  if (grade < 50) return 'Fail';
  if (grade < 70) return 'Average';
  if (grade < 90) return 'Good';
  return 'Excellent';
}

export function getNextLevelThreshold(currentLabel) {
  switch (currentLabel) {
    case 'Fail':
      return { label: 'Average', threshold: 50 };
    case 'Average':
      return { label: 'Good', threshold: 70 };
    case 'Good':
      return { label: 'Excellent', threshold: 90 };
    default:
      return null;
  }
}

export function generateRecommendations(currentData, currentGrade) {
  const currentLabel = classifyGrade(currentGrade);
  const nextLevel = getNextLevelThreshold(currentLabel);

  if (!nextLevel) {
    return [];
  }

  const recommendations = [];

  const studyHoursTest = { ...currentData };
  for (let i = 1; i <= 20; i += 0.5) {
    studyHoursTest.study_hours_per_week = Math.min(20, currentData.study_hours_per_week + i);
    const testGrade = predictGrade(studyHoursTest);
    if (testGrade >= nextLevel.threshold) {
      recommendations.push({
        metric: 'Study Hours per Week',
        currentValue: currentData.study_hours_per_week,
        recommendedValue: studyHoursTest.study_hours_per_week,
        increase: i,
        expectedGrade: Math.round(testGrade),
        targetLabel: nextLevel.label,
      });
      break;
    }
  }

  const attendanceTest = { ...currentData };
  for (let i = 1; i <= 40; i += 1) {
    attendanceTest.attendance_percentage = Math.min(100, currentData.attendance_percentage + i);
    const testGrade = predictGrade(attendanceTest);
    if (testGrade >= nextLevel.threshold) {
      recommendations.push({
        metric: 'Attendance Percentage',
        currentValue: currentData.attendance_percentage,
        recommendedValue: attendanceTest.attendance_percentage,
        increase: i,
        expectedGrade: Math.round(testGrade),
        targetLabel: nextLevel.label,
      });
      break;
    }
  }

  const assignmentTest = { ...currentData };
  for (let i = 1; i <= 50; i += 1) {
    assignmentTest.assignment_completion_rate = Math.min(
      100,
      currentData.assignment_completion_rate + i
    );
    const testGrade = predictGrade(assignmentTest);
    if (testGrade >= nextLevel.threshold) {
      recommendations.push({
        metric: 'Assignment Completion Rate',
        currentValue: currentData.assignment_completion_rate,
        recommendedValue: assignmentTest.assignment_completion_rate,
        increase: i,
        expectedGrade: Math.round(testGrade),
        targetLabel: nextLevel.label,
      });
      break;
    }
  }

  const engagementTest = { ...currentData };
  for (let i = 0.5; i <= 10; i += 0.5) {
    engagementTest.class_engagement_score = Math.min(10, currentData.class_engagement_score + i);
    const testGrade = predictGrade(engagementTest);
    if (testGrade >= nextLevel.threshold) {
      recommendations.push({
        metric: 'Class Engagement Score',
        currentValue: currentData.class_engagement_score,
        recommendedValue: engagementTest.class_engagement_score,
        increase: i,
        expectedGrade: Math.round(testGrade),
        targetLabel: nextLevel.label,
      });
      break;
    }
  }

  return recommendations;
}
