"use server";

import { generateIssuePlan, GeneratedIssue } from "@/lib/openai";
import { createGitHubIssue } from "@/lib/github";

export async function planIssueAction(prompt: string) {
    try {
        const issue = await generateIssuePlan(prompt);
        return { success: true, issue };
    } catch (error: any) {
        console.error("Action Error (Plan):", error);
        return { success: false, error: error.message || "Failed to analyze request" };
    }
}

export async function executeIssueAction(issue: GeneratedIssue, repoInfo: { owner: string; repo: string }) {
    try {
        const result = await createGitHubIssue(repoInfo.owner, repoInfo.repo, issue);
        return { success: true, url: result.html_url };
    } catch (error: any) {
        console.error("Action Error (Execute):", error);
        return { success: false, error: error.message || "GitHub API Error" };
    }
}
