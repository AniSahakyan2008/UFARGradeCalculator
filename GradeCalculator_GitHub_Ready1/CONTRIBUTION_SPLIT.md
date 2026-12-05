# Suggested three-person file split

This split keeps the Fina calculator behavior intact while giving each member a distinct set of files to own. Percentages are approximate source-line shares, not a promise about GitHub's contribution graph.

| Owner | Files | Approx. share | Main responsibility |
|---|---|---:|---|
| You | `wwwroot/index.html`, `wwwroot/styles.css`, `README.md`, `.gitignore`, `GradeCalculator.Project.slnx` | 40–45% | Page structure, visual design, responsive layout, and project overview |
| Groupmate 1 | `wwwroot/grade-calculator.js` | 28–32% | Grade entry, rendering, browser storage, and summary updates |
| Groupmate 2 | `wwwroot/grade-data.js`, `wwwroot/grade-calculations.js`, `wwwroot/ai-assistance.html`, `Program.cs`, `GradeCalculator.csproj`, `Properties/launchSettings.json`, `.github/workflows/build.yml` | 25–30% | Course data and calculations, AI disclosure, app setup, and CI build |

The proportions use approximate nonblank source lines and will move as the project changes. GitHub attributes work based on who actually makes and pushes commits; splitting files alone does not assign authorship. Have each person edit and commit their part under their own GitHub account, then review and test the combined project together.

The AI-assistance page is a transparency/disclosure page, not a live AI chatbot or grade-advice assistant.
