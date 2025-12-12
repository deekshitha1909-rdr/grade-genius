/*
  # Create Student Assessments Table

  1. New Tables
    - `student_assessments`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `attendance_percentage` (numeric, 60-100)
      - `study_hours_per_week` (numeric, 1-20)
      - `assignment_completion_rate` (numeric, 50-100)
      - `class_engagement_score` (numeric, 1-10)
      - `predicted_grade` (numeric, 0-100)
      - `performance_label` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `student_assessments` table
    - Add policy for authenticated users to read their own assessments
    - Add policy for authenticated users to insert their own assessments
    - Add policy for authenticated users to update their own assessments
    - Add policy for authenticated users to delete their own assessments
*/

CREATE TABLE IF NOT EXISTS student_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  attendance_percentage numeric NOT NULL CHECK (attendance_percentage >= 0 AND attendance_percentage <= 100),
  study_hours_per_week numeric NOT NULL CHECK (study_hours_per_week >= 0 AND study_hours_per_week <= 168),
  assignment_completion_rate numeric NOT NULL CHECK (assignment_completion_rate >= 0 AND assignment_completion_rate <= 100),
  class_engagement_score numeric NOT NULL CHECK (class_engagement_score >= 1 AND class_engagement_score <= 10),
  predicted_grade numeric NOT NULL CHECK (predicted_grade >= 0 AND predicted_grade <= 100),
  performance_label text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE student_assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own assessments"
  ON student_assessments
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own assessments"
  ON student_assessments
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own assessments"
  ON student_assessments
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own assessments"
  ON student_assessments
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS student_assessments_user_id_idx ON student_assessments(user_id);
CREATE INDEX IF NOT EXISTS student_assessments_created_at_idx ON student_assessments(created_at DESC);