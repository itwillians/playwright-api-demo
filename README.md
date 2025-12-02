Playwright API Testing Demo 🚀

A clean, scalable, and professional API testing project using Playwright + TypeScript.
This repository demonstrates modern REST API testing practices suitable for real companies, CI/CD pipelines, and international job applications.

🔥 Why This Project?

This project was designed to serve as:

✅ A portfolio project for international QA/SDET opportunities
✅ A clean starter template for API testing using Playwright
✅ A learning reference for API automation using TypeScript
✅ A ready-to-run CI/CD compliant setup

🧪 Features

✔ REST API tests with Playwright’s APIRequestContext

✔ GET and POST examples using a public API

✔ Clean test structure with assertions

✔ TypeScript support out-of-the-box

✔ HTML report generation

✔ Fast, lightweight, and CI-friendly

✔ No browser required — API-only test suite

📂 Project Structure
playwright-api-demo/
│
├── tests/
│   └── get-post.spec.ts       # GET + POST API tests
│
├── playwright.config.ts       # Project configuration
├── package.json               # Dependencies & scripts
├── README.md                  # Documentation
└── .gitignore                 # Ignored files

🚀 Getting Started
1. Install dependencies
npm install

2. Install Playwright dependencies
npx playwright install

3. Run the full test suite
npx playwright test

4. Open the HTML report
npx playwright show-report

🧪 Included Test Scenarios
✔ GET /posts

Validates:

Status code = 200

Response contains data

Content type is JSON

✔ POST /posts

Validates:

Status code = 201

Response echoes the sent payload

JSON structure matches expected format

Using a public REST API:
➡ https://jsonplaceholder.typicode.com

💻 Example Test (Snippet)
test('GET - Fetch a list of posts', async ({ request }) => {
  const response = await request.get('/posts');
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
});

🛠 Technology Stack

Node.js

TypeScript

Playwright Test Runner

HTML Reporter

JSONPlaceholder API

🌐 Ready for CI/CD

This project can be plugged into:

GitHub Actions

Jenkins

GitLab CI

Azure DevOps

CircleCI

Playwright automatically handles CI mode with:

Headless execution

Retries

HTML reporting

Fast API requests

📦 Available NPM Scripts
Command	Description
npm test	Runs all tests
npm run report	Opens the HTML report
npx playwright test	CI-style test execution
npx playwright show-report	Display Playwright report
🤝 Contributing

Feel free to:

Open issues

Submit pull requests

Suggest improvements

Use this as your own starter template

👤 Author

Willians Silveira
Software Test Engineer
GitHub: @itwillians

⭐ Support & Inspiration

If this project helped you, consider leaving a star ⭐ on GitHub. It helps recruiters find your profile and strengthens your portfolio!