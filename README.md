# ReproReady

**Your first bug report starts here.**

ReproReady helps first-time open-source contributors turn a rough description of a bug into a structured GitHub issue. It asks one question at a time, explains what information is missing and generates Markdown that you can copy or download.

## The problem

A first-time contributor might write “Settings is broken” without knowing what else a maintainer needs. Did the page freeze? Which button did they click? Does it happen every time? Missing details make it hard to reproduce the problem. Unfamiliar issue templates and Markdown can also discourage people from reporting it.

ReproReady guides contributors through those questions in plain language and handles the formatting for them.

## How to run it

### Option 1 — Run offline

1. On the GitHub repository page, select **Code → Download ZIP**.
2. Extract the ZIP and open the folder containing `index.html`, `style.css` and `script.js`. Keep these files together.
3. Double-click `index.html` to open it in a modern browser with JavaScript enabled.
4. Follow [Create a bug report](#create-a-bug-report) below.

The questionnaire, scoring, preview and Markdown export work offline. You do not need a GitHub account, Node.js or an API key for these features.

If you prefer Git, run these commands and open `index.html` in the cloned folder.

```sh
git clone https://github.com/arifaibrahim/sosc-challenge-2.git
cd sosc-challenge-2
```

### Option 2 — Run with the AI description enhancer

This version uses a local Node.js server and the Cloudflare Workers AI REST API. You need an internet connection, [Node.js 22 or newer](https://nodejs.org/) and a Cloudflare account.

1. Download and extract the project as described above. Open a terminal in the folder containing `server.js` and `package.json`.
2. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com/). Open **Workers AI → Use REST API**.
3. Select **Create a Workers AI API Token**, review the permissions and create the token. Copy the token privately and get the **Account ID** for the same account. See [Cloudflare’s REST API setup guide](https://developers.cloudflare.com/workers-ai/get-started/rest-api/).
4. Copy `.env.example` to `.env` beside `server.js`. If you already have a working `.env`, keep it.

   **Windows PowerShell**

   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS or Linux**

   ```sh
   cp .env.example .env
   ```

5. Open `.env` and enter the account ID and token after the equals signs. Paste the token without a `Bearer` prefix.

   ```dotenv
   CLOUDFLARE_ACCOUNT_ID=
   CLOUDFLARE_API_TOKEN=
   ```

6. Start the local server. No additional npm packages are required.

   ```sh
   npm run dev
   ```

7. Open [http://127.0.0.1:8787](http://127.0.0.1:8787) and keep the terminal open. Enter a description and select **Improve with AI**. Review the suggestion, then choose **Use improved description** or **Keep original**.

Press **Ctrl+C** to stop the server. Restart it after changing `.env`. If AI is unavailable, you can still complete the report manually.

**Keep your token private.** The project’s `.gitignore` excludes `.env`. Commit only the blank `.env.example` template. Never include real credentials in screenshots, issue reports or chat logs.

## Create a bug report

1. Enter the **project name**, **bug title** and **description**. For example, enter “ExampleApp”, “Blank screen after saving settings” and “When I click Save in Settings, the screen turns white.”
2. Select **Check my report**. The three opening fields earn 30%. Review the missing sections and why each matters.
3. Select **Help Me Complete My Report →**. Add one action at a time with **+ Add Step**. Use the arrows to reorder steps or × to remove one.
4. Explain what you expected, what actually happened, which device and browser you used, and how often the problem occurs. Use **Back** to revise an answer or **I'm not sure** to skip one.
5. Optionally include an error message or a screenshot link. Select **Generate the Report** to see the before-and-after comparison.
6. Use **Preview Report** to review the formatting and **Edit Report** to correct details. Choose **Copy Markdown** or **Download .md** to save the result.

ReproReady does not post to GitHub automatically. Check the project's contribution guidelines and paste your report into the appropriate issue template. Save your work before refreshing, closing the tab or selecting **Start New Report**.

## AI feature in action

The optional enhancer uses Google Gemma 4 through Cloudflare Workers AI. When you request a rewrite, the app sends the description field to Cloudflare through the local server. Remove private information first. The model is asked to preserve the facts and avoid inventing missing details. Check the suggestion before accepting it.

![ReproReady showing the original bug description, AI suggestion and both review buttons](screenshots/ai-demo.webp)

The local server allows five AI requests per minute. Cloudflare usage limits also apply. The score is calculated in the browser and does not depend on AI.

## How the score works

| Section | Weight |
| --- | ---: |
| Project name | 5% |
| Bug title | 10% |
| Description | 15% |
| Steps to reproduce | 25% |
| Expected behaviour | 15% |
| Actual behaviour | 15% |
| Environment details | 10% |
| Frequency | 5% |
| **Total** | **100%** |

The device or operating system and browser earn 5% each. One nonempty step earns the full steps weight. Skipped answers earn no points. Error messages and screenshot links are optional.

A score of 100% means all scored fields are filled. It cannot guarantee that a maintainer will reproduce the bug.

## Quick checks

- Try “It doesn't work.” A local wording hint suggests adding a specific action and result.
- Complete every scored field except the browser. Expect 95%. Add the browser to reach 100%.
- Preview the report and compare it with the downloaded Markdown. Both should use your final step order.
- If the AI button fails, confirm that you started the server in the project folder, opened the exact address above and saved both values in `.env`. The report builder still works without the API.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Report form, instructions and AI controls |
| `style.css` | Responsive layout and visual design |
| `script.js` | Guided questions, vague wording suggestions, scoring, preview and Markdown export |
| `server.js` | Local server and Cloudflare API requests |
| `package.json` | Node.js requirements and start commands |
| `.env.example` | Blank configuration template |
| `.gitignore` | Keeps local credentials out of Git |
| `screenshots/ai-demo.webp` | Example of a successful AI rewrite |
