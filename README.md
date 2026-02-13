# Autonomous Sprint Planner

The Autonomous Sprint Planner is a specialized system designed to transform natural language task descriptions into structured, high-quality GitHub issues. Built with Next.js 15 and powered by AI reasoning, the application automates the process of issue categorization, prioritization, and technical documentation.

![Application Preview](public/screenshot.png)

## Core Capabilities

### Natural Language Processing
The system utilizes advanced language models to interpret user intent. By analyzing descriptions such as "Add user authentication with Supabase, high priority," the AI identifies core requirements and determines the necessary technical context.

### Automated Issue Structuring
Based on the analysis, the system generates a comprehensive GitHub issue including:
- Descriptive and concise titles.
- Detailed Markdown bodies with technical specifications and acceptance criteria.
- Automated labeling (e.g., feature, bug, documentation).
- Priority assessment (P0-P2) based on urgency and impact.
- Proper assignee mapping.

### Technical Reasoning Loop
A dedicated reasoning module provides visibility into the agent's decision-making process. The system logs cada analytical step, from initial intent deconstruction to final payload formatting, ensuring transparency and reliability.

### Seamless GitHub Integration
Direct integration with the GitHub API via Octokit allows for instantaneous deployment of generated plans into active repositories.

## Technical Architecture

- **Framework**: Next.js 15 (App Router, Server Actions)
- **AI Engine**: OpenAI (gpt-4o-mini) with Structured Output support
- **Repository Management**: Octokit SDK
- **Interface**: Tailwind CSS, Radix UI, Framer Motion
- **Typography**: Geist Mono for technical clarity

## Setup and Installation

### Prerequisites
- Node.js 18.x or later
- npm or yarn
- GitHub Personal Access Token with write permissions for Issues
- OpenAI API Key

### Configuration
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory based on `.env.example`:
   ```env
   OPENAI_API_KEY=your_openai_api_key
   GITHUB_TOKEN=your_github_token
   ```

### Execution
Start the development server:
```bash
npm run dev
```
The application will be accessible at `http://localhost:3000`.

## Usage Guidelines
1. Configure the target repository (owner and name) in the dashboard header.
2. Input the task description in the Command Center.
3. Initiate the planning process to generate the issue preview.
4. Review the AI-generated Markdown content.
5. Execute the deployment to create the issue on GitHub.
