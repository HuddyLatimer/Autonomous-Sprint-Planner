import { Octokit } from "octokit";

if (!process.env.GITHUB_TOKEN) {
  // We skip throwing error here to allow the build to pass, but the app will log errors gracefully
}

export const getOctokit = () => {
  if (!process.env.GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN is missing. Please check your system logs.");
  }
  return new Octokit({ auth: process.env.GITHUB_TOKEN });
};

export async function createGitHubIssue(owner: string, repo: string, issue: {
  title: string;
  body: string;
  labels: string[];
  assignees?: string[];
}) {
  const octokit = getOctokit();
  
  try {
    const response = await octokit.rest.issues.create({
      owner,
      repo,
      title: issue.title,
      body: issue.body,
      labels: issue.labels,
      assignees: issue.assignees,
    });
    return response.data;
  } catch (error: any) {
    console.error("GitHub API Error:", error);
    throw new Error(error.message || "Failed to create GitHub issue");
  }
}
