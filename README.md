# NEXORA // SYSTEM FAILURE

> **Something is broken. Find it. Fix it. Prove it.**

Welcome to the **Nexora System Failure** debugging challenge. 

Nexora is a premium, futuristic experience-discovery platform built for exploring events, booking passes, and saving favorite experiences. We recently had a system-wide update, and several bugs have crept into the frontend. 

Your mission as a developer is to run the application, explore the features, find the broken behaviors, fix them, and submit your corrections via a Pull Request.

---

## The Workflow

To complete the challenge, follow these steps:

```text
Clone the Repository
         ↓
 Run the App Locally
         ↓
Explore & Find Behaviors
         ↓
  Reproduce the Bugs
         ↓
Investigate Code & Fix
         ↓
Test Desktop & Mobile Layouts
         ↓
Commit, Push, & Create PR
```

---

## 1. Local Setup

### Clone the Repository
Clone the repository to your local machine:
```bash
git clone <repository-url>
cd nexora-system-failure
```

### Create a Development Branch
Never make changes directly on the `main` branch. Create a new branch with the prefix `fix/` followed by your name or GitHub username:
```bash
git checkout -b fix/<your-username>
```
*Example:* `git checkout -b fix/alex-dev`

### Run the Website
This is a pure frontend application (HTML, CSS, and Vanilla JavaScript). There are no compilation steps, database installations, or API keys required.
- You can run this by opening `index.html` in your browser.
- **Recommended**: Run it using a local HTTP server (such as the VS Code **Live Server** extension, Python's `python -m http.server`, or Node's `npx browser-sync start --server`). This ensures localStorage and module imports behave consistently.

---

## 2. The Task

1. **Test the Site**: Work through all key features of the website:
   - Resizing the browser window to test mobile responsiveness.
   - Searching and filtering through the experience catalog.
   - Opening experience details in the popup modal.
   - Adjusting ticket quantities and checking calculated totals.
   - Saving (favoriting) experiences and booking passes (persisting in the "Saved" and "My Passes" dashboards).
2. **Find the Bugs**: We have introduced a few bugs. Some are layout-related, some are UI controls that don't work, and some are synchronization issues.
3. **Fix the Bugs**: Locate the root cause in the CSS/JS files and implement the cleanest possible fix. Keep your changes minimal and document them well.

---

## 3. Git Commit and PR Rules

Once you have resolved the issues, prepare your code for review:

1. **Commit your changes** with a meaningful commit message:
   ```bash
   git add .
   git commit -m "fix: resolve frontend bugs and layout issues"
   ```
2. **Push your branch** to the remote repository:
   ```bash
   git push origin fix/<your-username>
   ```
3. **Open a Pull Request**: Go to GitHub and open a Pull Request from your branch to `main`.
4. **Fill out the Pull Request Template**: You must fill out the description detailing the bugs you identified, how you reproduced them, and what fixes you applied.

---

## 4. AI Policy

AI assistants (like ChatGPT, Claude, Copilot, Cursor, etc.) are allowed and encouraged. 

However, **you are fully responsible** for every line of code you submit. During the PR review, you may be asked to explain:
- Why a bug occurred.
- Why your code resolves it.
- How you tested the behavior.

Use AI to help you learn and write code, but make sure you understand the solution.

Good luck!