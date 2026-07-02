import React, { createContext, useContext, useState } from 'react';

const TimetableContext = createContext();

export const useTimetable = () => {
  return useContext(TimetableContext);
};

export const TimetableProvider = ({ children }) => {
  // Initialize with null or some default mock data for development
  const [timetableData, setTimetableData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // A mock function that we can call to populate context with sample data
  const loadMockData = () => {
    setTimetableData({
      college: { value: "RV College of Engineering", confidence: 99 },
      university: { value: "Visvesvaraya Technological University", confidence: 95 },
      department: { value: "Computer Science & Engineering", confidence: 98 },
      semester: "5th Semester",
      section: "B",
      scheme: "2021 Scheme",
      subjects: [
        { subjectCode: "18CS51", subjectName: "Management and Entrepreneurship for IT Industry", faculty: "Dr. Smitha T", credits: "3", type: "Theory" },
        { subjectCode: "18CS52", subjectName: "Computer Networks and Security", faculty: "Prof. Rajesh Kumar", credits: "4", type: "Theory" },
        { subjectCode: "18CS53", subjectName: "Database Management Systems", faculty: "Dr. Ramesh B", credits: "4", type: "Theory" },
      ],
      labs: [
        { subjectCode: "18CSL57", subjectName: "Computer Networks Laboratory", faculty: "Prof. Rajesh Kumar" },
        { subjectCode: "18CSL58", subjectName: "DBMS Laboratory", faculty: "Dr. Ramesh B" }
      ],
      faculty: ["Dr. Smitha T", "Prof. Rajesh Kumar", "Dr. Ramesh B"],
      resources: {
        textbooks: ["Principles of Management by P. C. Tripathi", "Computer Networks by Andrew S Tanenbaum"],
        referenceBooks: [],
        notes: ["Smartzworld Notes Module 1-5"],
        youtube: ["Neso Academy", "Gate Smashers"],
        nptel: ["NPTEL Computer Networks"],
        swayam: [],
        coursera: [],
        github: ["awesome-dbms"],
        labManuals: ["VTU Official Lab Manual"],
        questionBanks: [],
        previousYearPapers: ["2020 Question Paper", "2021 Question Paper"],
        codingPlatforms: ["HackerRank SQL Practice"]
      },
      studyPlan: {
        todaysPlan: "Review Module 1 of 18CS51 and prepare for CN Lab.",
        tomorrowsPlan: "Practice SQL queries for DBMS.",
        weeklyPlan: "Complete assignments for 18CS52 and revise DBMS Module 2.",
        monthlyPlan: "Cover 60% of syllabus for upcoming Internal Assessments.",
        semesterPlan: "Focus heavily on DBMS and CN core concepts."
      },
      schedule: [
        { day: "Monday", time: "09:00 - 10:00", subjectCode: "18CS51", type: "Theory" },
        { day: "Monday", time: "10:00 - 11:00", subjectCode: "18CS52", type: "Theory" },
        { day: "Monday", time: "11:15 - 01:15", subjectCode: "18CSL57", type: "Lab" },
        { day: "Tuesday", time: "09:00 - 10:00", subjectCode: "18CS53", type: "Theory" },
        { day: "Tuesday", time: "10:00 - 12:00", subjectCode: "18CSL58", type: "Lab" },
        { day: "Wednesday", time: "09:00 - 10:00", subjectCode: "18CS52", type: "Theory" },
        { day: "Wednesday", time: "10:00 - 11:00", subjectCode: "18CS51", type: "Theory" },
        { day: "Thursday", time: "11:15 - 12:15", subjectCode: "18CS53", type: "Theory" },
        { day: "Friday", time: "09:00 - 12:00", subjectCode: "18CSL57", type: "Lab" }
      ],
      analytics: { totalSubjects: 3, totalLabs: 2, credits: 15, weeklyStudyHours: 24, attendanceRisk: "Low", difficultyScore: 7, studyHealthScore: 82, stressPrediction: "Moderate", freeHours: ["Monday 2-4 PM", "Thursday 10-11 AM"] },
      priorityRanking: ["18CS52", "18CS53", "18CS51"],
      calendarEvents: [
        { eventTitle: "CN Lab Internal", eventType: "Exam" },
        { eventTitle: "DBMS Assignment Due", eventType: "Deadline" }
      ],
      revisionPlan: { strategy: "Revise theory on weekends, practice SQL daily." },
      examPreparation: { tips: ["Focus on previous year papers for 18CS51.", "Practice subnetting problems for 18CS52."] },
      insights: ["18CS52 is the most time-consuming subject.", "Best day for lab work is Friday."],
      issues: ["Missing faculty name for 18CS53 lecture slot on Wednesday."],
      humanFriendlySummary: "You have 3 theory subjects and 2 labs this semester. Your workload is moderate with 24 recommended weekly study hours. Computer Networks and Security will require the most attention."
    });
  };

  const updateTimetableData = (data) => {
    setTimetableData(data);
  };

  const value = {
    timetableData,
    isLoading,
    setIsLoading,
    error,
    setError,
    updateTimetableData,
    loadMockData
  };

  return (
    <TimetableContext.Provider value={value}>
      {children}
    </TimetableContext.Provider>
  );
};
