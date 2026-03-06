
export const studyPlanPrompt = (data) => `
Create a personalised study schedule for a student based on:

Class: ${data.class}
Weak Topics: ${data.weak}
Daily Study Time: ${data.time}
Exam Date: ${data.exam}
Goal: ${data.goal}

Break into daily tasks with revision cycles.
`

export const quizPrompt = (chapter) => `
Generate a 10-question MCQ quiz for the chapter: ${chapter}.
Add answers and explanations.
`
