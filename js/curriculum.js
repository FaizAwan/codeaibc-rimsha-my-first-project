/*
  curriculum.js
  -------------
  Defines the class / level list and the education board list used by the
  dashboard, and a helper that builds the chapter list for each class from the
  lesson library in solver.js. All text is English.
*/

const CLASSES = [
  { id: "class1", name: "Class 1" },
  { id: "class2", name: "Class 2" },
  { id: "class3", name: "Class 3" },
  { id: "class4", name: "Class 4" },
  { id: "class5", name: "Class 5" },
  { id: "class6", name: "Class 6" },
  { id: "class7", name: "Class 7" },
  { id: "class8", name: "Class 8" },
  { id: "class9", name: "Class 9" },
  { id: "class10", name: "Class 10" },
  { id: "class11", name: "Class 11" },
  { id: "class12", name: "Class 12" },
  { id: "college", name: "College Level" },
  { id: "university", name: "University Level" }
];

const BOARDS = [
  { id: "general", name: "General Syllabus" },
  { id: "cambridge", name: "Cambridge" },
  { id: "ib", name: "International Baccalaureate (IB)" },
  { id: "national", name: "National Board" }
];

/* Which lesson topics belong to which class, in order of difficulty. */
const CLASS_TOPICS = {
  class1: ["basic"],
  class2: ["basic"],
  class3: ["basic", "fractions"],
  class4: ["basic", "fractions"],
  class5: ["basic", "fractions", "percentage"],
  class6: ["basic", "fractions", "percentage", "algebra"],
  class7: ["fractions", "percentage", "algebra", "geometry"],
  class8: ["percentage", "algebra", "geometry", "statistics"],
  class9: ["algebra", "quadratic", "geometry", "statistics"],
  class10: ["algebra", "quadratic", "geometry", "trigonometry", "statistics"],
  class11: ["quadratic", "trigonometry", "logarithms", "statistics"],
  class12: ["trigonometry", "calculus", "logarithms", "statistics"],
  college: ["calculus", "logarithms", "statistics", "trigonometry"],
  university: ["calculus", "statistics", "logarithms"]
};

/* Returns the list of chapters (topics) for a given class id. */
function getChaptersForClass(classId) {
  const ids = CLASS_TOPICS[classId] || [];
  return ids
    .map((id) => TOPICS.find((t) => t.id === id))
    .filter(Boolean);
}

/* Returns the lessons for a topic id (from solver.js). */
function getLessonsForTopic(topicId) {
  return LESSONS[topicId] || [];
}