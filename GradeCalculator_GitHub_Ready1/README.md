# Semester Grade Calculator

A local ASP.NET Core web app for entering first-year A1/A2 grades. It keeps the original Fina calculator behavior: grades from 0 to 20, ECTS-weighted averages, browser-local saving, and a pass decision that requires at least 10/20 in every subject.

## Run locally

Requirements: .NET 11 SDK.

From this folder, run:

```powershell
dotnet run --project .\GradeCalculator.csproj --no-launch-profile
```

Open <http://localhost:5080>. Grades are stored in the browser's local storage on that device. Use **Clear all grades** to remove them.

You can also open `wwwroot/index.html` directly from a downloaded folder; the page and its classic JavaScript file are designed to work without a web server.

## Project layout

- `Program.cs` — ASP.NET Core host and static-file setup.
- `wwwroot/index.html` — calculator page markup.
- `wwwroot/styles.css` — calculator appearance and responsive layout.
- `wwwroot/grade-calculator.js` — rendering, grade entry, status summaries, and local persistence.
- `wwwroot/grade-data.js` — semesters, subjects, ECTS values, and storage key.
- `wwwroot/grade-calculations.js` — weighted average, display formatting, and pass-status helpers.
- `wwwroot/ai-assistance.html` — project AI-assistance disclosure; this is not an interactive chatbot.
- `.github/workflows/build.yml` — Release build on pushes and pull requests.

## Working as a three-person group

See `CONTRIBUTION_SPLIT.md` for suggested file ownership and approximate source-line shares. Each group member should make and commit their own assigned changes for GitHub to attribute contributions accurately.

Before uploading, replace any AI-tool/session details in the disclosure page if they do not accurately describe your group's work. Follow your instructor's AI-use disclosure rules.

## Publishing to GitHub

Create a repository, then upload the project files or push them using Git. Include `.github`, `Properties`, and `wwwroot`. Do not upload `.vs`, `bin`, or `obj` build folders.
