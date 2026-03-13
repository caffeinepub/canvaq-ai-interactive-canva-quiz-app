# CanvaQ.ai   Interactive Canva Quiz App

## Overview
An interactive web quiz application designed for ESL middle school students to test their knowledge of Canva design tools and features.

## Core Features

### Quiz Structure
- 8 multiple-choice questions with 4 answer options each
- Questions cover key Canva topics:
  - Adding text and images
  - Using templates
  - Working with colors and fonts
  - Saving and sharing work
- Simple, clear English suitable for ESL learners

### User Interface
- Quiz starts immediately upon app loading, displaying the first question
- Display one question at a time
- Navigation controls:
  - "Next" button to advance to the next question
  - "Previous" button to go back to previous questions
  - "Submit" button appears on the final question
- Progress indicator showing current question number

### Header Navigation
- Header contains "CanvaQ.ai" text and logo in the top-left corner
- Clicking on the logo or text navigates back to the home screen
- Logo/text behaves as a clickable link with hover and click effects
- From any quiz state (mid-quiz or results page), clicking resets the quiz and returns to the initial home screen

### Results Display
- Show final score after quiz submission
- Display all questions with:
  - User's selected answers
  - Correct answers highlighted
  - Clear indication of right/wrong responses
- "Restart Quiz" button to retake the quiz (returns to first question)

### Data Storage
- Backend stores the quiz questions and correct answers
- No user authentication required
- Quiz results are displayed immediately without persistent storage

## Technical Requirements
- All quiz content and questions are stored in the backend
- Frontend manages quiz state (current question, user answers, navigation)
- Quiz initializes directly to the first question view
- Header logo/text click resets all quiz state and returns to home screen
- Simple, clean interface optimized for middle school students
