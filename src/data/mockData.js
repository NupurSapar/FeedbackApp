export const mockForms = [
  { id: 1, title: "Employee Satisfaction Q4", responses: 142, sentiment: 78, created: "Dec 10, 2024", status: "active", questions: 12 },
  { id: 2, title: "Product Feature Feedback", responses: 89, sentiment: 65, created: "Dec 5, 2024", status: "active", questions: 8 },
  { id: 3, title: "Onboarding Experience Survey", responses: 234, sentiment: 82, created: "Nov 28, 2024", status: "closed", questions: 15 },
  { id: 4, title: "Customer NPS Survey", responses: 567, sentiment: 71, created: "Nov 15, 2024", status: "closed", questions: 6 },
];

export const mockInsights = [
  { type: "positive", text: "Response rate increased 23% compared to last month's surveys.", icon: "trending" },
  { type: "warning", text: "Questions 3 and 7 show high contradiction rate (68%). Consider revising.", icon: "alert" },
  { type: "info", text: "Engagement drops significantly after the 8th question. Shorter forms recommended.", icon: "info" },
  { type: "positive", text: "Text responses show strong satisfaction with onboarding process.", icon: "check" },
];
