
import { Challenge, Category, MilestoneMessage } from './types';

export const CHALLENGES: Challenge[] = [
  {
    day: 1,
    title: "The Career Audit",
    category: Category.CAREER_CLARITY,
    explanation: "Before moving forward, you need to know where you stand. Reflect on your current role and overall job satisfaction.",
    task: "List 3 things you love about your current career path and 3 things you want to change by Day 100.",
    estimatedTime: "15 mins"
  },
  {
    day: 2,
    title: "LinkedIn Headline Refresh",
    category: Category.PERSONAL_BRANDING,
    explanation: "Your headline is the most visible part of your profile. It shouldn't just be your job title; it should be your value proposition.",
    task: "Update your LinkedIn headline to: [Current Role] | Helping [Target Audience] [Result you deliver].",
    estimatedTime: "10 mins"
  },
  {
    day: 3,
    title: "Deep Work Foundation",
    category: Category.PRODUCTIVITY,
    explanation: "Constant notifications kill high-level thinking. Creating a ritual for focus is the ultimate skill.",
    task: "Choose a 90-minute block for tomorrow where you will turn off all notifications and focus on one single task.",
    estimatedTime: "5 mins"
  },
  {
    day: 4,
    title: "The AI Tools Inventory",
    category: Category.SKILL_BUILDING,
    explanation: "AI is no longer optional. Identifying where it can help you is the first step to staying relevant.",
    task: "Research and find one AI tool (e.g., ChatGPT, Claude, Gamma) that can automate a repetitive task in your daily workflow.",
    estimatedTime: "20 mins"
  },
  {
    day: 5,
    title: "Draft Your Elevator Pitch",
    category: Category.INTERVIEW_PREP,
    explanation: "You never know when you'll meet a key contact. Being able to explain what you do in 30 seconds is crucial.",
    task: "Write out a 3-sentence summary of who you are, what you've achieved, and what you're looking for next.",
    estimatedTime: "15 mins"
  },
  {
    day: 6,
    title: "The Network Ping",
    category: Category.PERSONAL_BRANDING,
    explanation: "Networking is best done when you don't need a job. Maintaining loose ties is more valuable than cold outreach.",
    task: "Send a 'just checking in' message to 2 former colleagues or classmates without asking for anything.",
    estimatedTime: "10 mins"
  },
  {
    day: 7,
    title: "Weekly Review & Celebration",
    category: Category.CAREER_CLARITY,
    explanation: "Reflection turns experience into insight. Celebrate that you've finished week one!",
    task: "Review your notes from the last 6 days. Write down one thing you've learned about your professional self this week.",
    estimatedTime: "15 mins"
  }
];

// Dynamically generate placeholders for 8-100 to ensure app scaffold is complete
for (let i = 8; i <= 100; i++) {
  CHALLENGES.push({
    day: i,
    title: `Day ${i}: Advanced Professional Growth`,
    category: i % 5 === 0 ? Category.SKILL_BUILDING : Category.PERSONAL_BRANDING,
    explanation: "Keep the momentum going! This stage focuses on refining your professional presence and deeper skill mastery.",
    task: "Perform a deep dive into an industry trend or update one key project in your portfolio.",
    estimatedTime: "20 mins"
  });
}

export const QUOTES = [
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Opportunities don't happen. You create them. — Chris Grosser",
  "Don't wish it were easier. Wish you were better. — Jim Rohn",
  "Your career is a marathon, not a sprint. Pace yourself and keep learning.",
  "Be so good they can't ignore you. — Steve Martin",
  "The expert in anything was once a beginner."
];

export const MILESTONES: MilestoneMessage[] = [
  { day: 7, title: "The First Week!", message: "You've built the foundation. Momentum is starting to work in your favor." },
  { day: 30, title: "Consistency King/Queen!", message: "One month down! Your professional habits are officially forming." },
  { day: 50, title: "Halfway Point!", message: "50 days of growth. Look back at where you were on Day 1. Incredible progress." },
  { day: 75, title: "The Home Stretch!", message: "You're in the elite tier of people who finish what they start." },
  { day: 100, title: "Mission Accomplished!", message: "100 days of transformation. Your career will never be the same. Time to celebrate!" }
];
