# Interview Project - String Processor

## Overview

A Next.js application for processing and transforming strings.

## Getting Started

### 1. Fork This Repository

1. Click the "Fork" button at the top right of this repository
2. Your fork will be created as a private repository in your GitHub account
3. Clone your forked repository to your local machine

### 2. Complete the Assignment

Follow the instructions in the "Your Task" section below to complete the assignment.

### 3. Submit Your Work

Once you've completed the assignment:

1. Commit and push your changes to your forked repository
2. Create a Pull Request from your fork back to the original repository
3. Add a description of your changes and any notes you'd like to share about your implementation

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Your Task

### Implement the Core Function

The main task is to implement the `doTheStringThing` function in `service.ts`.

**Requirements:**

1. Remove ALL whitespaces from the input string
2. Remove ALL special characters and numbers
3. Sort the remaining alphabetic characters with these rules:
   - Lowercase letters come first (sorted a-z)
   - Uppercase letters come second (sorted A-Z)
4. When the user clicks Submit, display the sorted string (you can decide where and how to display it)

**Expected Output Examples:**

| Input                 | Output         |
| --------------------- | -------------- |
| `"c B a"`             | `"acB"`        |
| `"hello WORLD"`       | `"ehlloDLORW"` |
| `"  test  "`          | `"estt"`       |
| `"Z a B c"`           | `"acBZ"`       |
| `"321 abc XYZ"`       | `"abcXYZ"`     |
| `"hello123 WORLD!!!"` | `"ehlloDLORW"` |

### Code Quality & Styling

After implementing the function, review the codebase and improve it as you see fit. You are free to:

- Refactor any code
- Reorganize components
- Change the UI/styling however you want
- Apply any best practices you think are important
- Make the code production-ready

## Testing the Application

1. Enter a string in the input field
2. Click "Submit" to process
3. View the result
4. Click "Load History" to see previous submissions

## Project Structure

- `app/` - Next.js app directory
- `service.ts` - Service layer
- `logger.ts` - Logger configuration
- `database.txt` - Data storage
