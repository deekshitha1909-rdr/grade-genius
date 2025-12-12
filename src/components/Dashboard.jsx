import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  LogOut,
  TrendingUp,
  BookOpen,
  Calendar,
  Target,
  Award,
  AlertCircle,
  ArrowRight,
  BarChart3,
} from 'lucide-react';
import {
  predictGrade,
  classifyGrade,
  generateRecommendations,
} from '../lib/mlModel';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [studentData, setStudentData] = useState({
    attendance_percentage: 80,
    study_hours_per_week: 10,
    assignment_completion_rate: 75,
    class_engagement_score: 5,
  });

  const predictedGrade = predictGrade(studentData);
  const performanceLabel = classifyGrade(predictedGrade);
  const recommendations = generateRecommendations(studentData, predictedGrade);

  const handleSliderChange = (field, value) => {
    setStudentData((prev) => ({ ...prev, [field]: value }));
  };

  const getLabelColor = (label) => {
    switch (label) {
      case 'Excellent':
        return 'text-green-700 bg-green-100';
      case 'Good':
        return 'text-blue-700 bg-blue-100';
      case 'Average':
        return 'text-yellow-700 bg-yellow-100';
      case 'Fail':
        return 'text-red-700 bg-red-100';
      default:
        return 'text-gray-700 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Academic Counseling System</h1>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Your Current Metrics
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      Attendance
                    </label>
                    <span className="text-sm font-semibold text-blue-600">
                      {studentData.attendance_percentage}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={studentData.attendance_percentage}
                    onChange={(e) =>
                      handleSliderChange('attendance_percentage', Number(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>60%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      Study Hours/Week
                    </label>
                    <span className="text-sm font-semibold text-blue-600">
                      {studentData.study_hours_per_week}h
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    value={studentData.study_hours_per_week}
                    onChange={(e) =>
                      handleSliderChange('study_hours_per_week', Number(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1h</span>
                    <span>20h</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      Assignment Completion
                    </label>
                    <span className="text-sm font-semibold text-blue-600">
                      {studentData.assignment_completion_rate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={studentData.assignment_completion_rate}
                    onChange={(e) =>
                      handleSliderChange('assignment_completion_rate', Number(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      Class Engagement
                    </label>
                    <span className="text-sm font-semibold text-blue-600">
                      {studentData.class_engagement_score}/10
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={studentData.class_engagement_score}
                    onChange={(e) =>
                      handleSliderChange('class_engagement_score', Number(e.target.value))
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1</span>
                    <span>10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-600" />
                Predicted Performance
              </h2>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex-1">
                  <div className="text-5xl font-bold text-gray-900 mb-2">
                    {predictedGrade.toFixed(1)}%
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getLabelColor(
                        performanceLabel
                      )}`}
                    >
                      {performanceLabel}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-2">Grade Distribution</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-green-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: predictedGrade >= 90 ? '100%' : '0%' }}
                        />
                      </div>
                      <span className="text-gray-600">90-100 Excellent</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-blue-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{
                            width:
                              predictedGrade >= 70 && predictedGrade < 90
                                ? '100%'
                                : predictedGrade >= 90
                                ? '100%'
                                : '0%',
                          }}
                        />
                      </div>
                      <span className="text-gray-600">70-89 Good</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-yellow-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-500"
                          style={{
                            width:
                              predictedGrade >= 50 && predictedGrade < 70
                                ? '100%'
                                : predictedGrade >= 70
                                ? '100%'
                                : '0%',
                          }}
                        />
                      </div>
                      <span className="text-gray-600">50-69 Average</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-red-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500"
                          style={{ width: predictedGrade < 50 ? '100%' : '0%' }}
                        />
                      </div>
                      <span className="text-gray-600">&lt;50 Fail</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Personalized Recommendations
              </h2>

              {recommendations.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Based on your current performance, here's what you can do to reach{' '}
                    <span className="font-semibold">{recommendations[0].targetLabel}</span> status:
                  </p>
                  {recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-2">{rec.metric}</h3>
                          <div className="flex items-center gap-3 text-sm mb-2">
                            <span className="text-gray-600">
                              Current: <span className="font-semibold">{rec.currentValue}</span>
                            </span>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                            <span className="text-blue-600">
                              Target:{' '}
                              <span className="font-semibold">
                                {rec.recommendedValue.toFixed(1)}
                              </span>
                            </span>
                          </div>
                          <p className="text-sm text-gray-700">
                            Increase by <span className="font-semibold">{rec.increase.toFixed(1)}</span> to potentially reach{' '}
                            <span className="font-semibold">{rec.expectedGrade}%</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Excellent Work!
                  </h3>
                  <p className="text-gray-600">
                    You're already at the highest performance level. Keep up the great work!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
