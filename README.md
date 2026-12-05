# Academic Grade Calculator

A local ASP.NET Core web application for tracking first-year grades in semesters A1 and A2. It shows each subject's grade and percentage, ECTS-weighted block and semester averages, the annual average, and an independent academic pass/fail decision.

## Requirements

- .NET 11 SDK
- Google Chrome (for the optional browser-based automated test page)

## Run locally

From PowerShell, after opening a terminal in the cloned project folder:

```powershell
dotnet run --project .\GradeCalculator.csproj --no-launch-profile
```

Open <http://localhost:5080> in Chrome. Keep the terminal and application running while using the page. Press Ctrl+C in the terminal to stop it. Grades are stored in the browser's local storage on this device.

You can also open `wwwroot/index.html` directly from a downloaded folder; the calculator page uses a regular script so its semester cards still load without a web server. The separate browser test page still requires the app to be running at `http://localhost:5080`.

To build and publish a Release version:

```powershell
dotnet publish .\GradeCalculator.csproj --configuration Release --output .\publish
dotnet .\publish\GradeCalculator.dll
```

The published app also listens on `http://localhost:5080`.

## Calculation rules

- A subject percentage is its grade divided by 20, multiplied by 100. ECTS do not change this percentage.
- Each block average is the weighted mean of the evaluated subject grades using their ECTS values.
- A semester average is the weighted mean of its block averages using each block's evaluated ECTS. When fully graded, the evaluated ECTS equal the configured block coefficient.
- The annual average combines A1 and A2 using their evaluated ECTS. A1 and A2 each total 30 ECTS.
- A grade of 10/20 passes an individual subject. Any grade below 10 makes the academic result FAIL; PASS requires every required subject to be entered and at least 10. Missing grades produce PENDING unless a failed subject already makes the result FAIL.
- Values are displayed to two decimal places. Empty averages and percentages display as an em dash, not NaN or Infinity.

The sample values in the task request (8 at 6 ECTS, 15 at 4 ECTS, and 18 at 3 ECTS) give `(8×6 + 15×4 + 18×3) / 13 = 162/13 = 12.46/20`, or 62.31%. The claimed 12/20 (60%) does not follow from those inputs; the calculator uses the formula and inputs consistently.

## Automated tests

No test framework was present in the existing project. The project includes a browser-based test page that tests the shared calculation module and the real UI, including updates, validation, all eight block coefficients, A1/A2 weighting, and pass/fail boundaries.

With the app running, use Chrome's headless mode from PowerShell:

```powershell
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
& $chrome --headless --disable-gpu --no-first-run --user-data-dir="$env:TEMP\grade-calculator-tests" --dump-dom http://localhost:5080/calculation-tests.html
```

The page reports passed/failed counts and sets `data-tests-failed` on its HTML element. The test page saves and restores the calculator's browser grade storage after exercising the UI.

## Add the project to GitHub

Create an empty repository on GitHub, then either upload the contents of this project folder using **Add file → Upload files**, or clone the new repository and copy these project files into it before committing and pushing. Include `.github`, `.gitignore`, `Properties`, and `wwwroot`; do not upload `bin`, `obj`, `.vs`, or `publish` folders. The GitHub Actions workflow in `.github/workflows/build.yml` builds the Release configuration for pushes and pull requests.

## Project files

- `Program.cs` — starts the ASP.NET Core host on `http://localhost:5080` and serves static web files.
- `GradeCalculator.csproj` and `GradeCalculator.Project.slnx` — .NET project and solution configuration.
- `wwwroot/index.html` — calculator interface, course data, rendering, input validation, and local persistence.
- `wwwroot/grade-calculations.js` — shared, pure subject percentage, weighted-average, and academic-status functions.
- `wwwroot/calculation-tests.html` — automated browser test harness for the calculations and live UI.
- `wwwroot/ai-assistance.html` — project AI-assistance disclosure.
- `.github/workflows/build.yml` — GitHub Actions Release build check.
- `Properties/launchSettings.json` — Visual Studio development launch profile.
