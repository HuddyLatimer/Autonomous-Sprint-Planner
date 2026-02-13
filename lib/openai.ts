import { OpenAI } from "openai";
import { zodResponseFormat } from "openai/helpers/zod";
import { z } from "zod";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export const IssueSchema = z.object({
    title: z.string().describe("Concise and descriptive title for the GitHub issue"),
    body: z.string().describe("Markdown content for the issue body, including context and acceptance criteria"),
    labels: z.array(z.string()).describe("Relevant GitHub labels (e.g., bug, feature, documentation)"),
    priority: z.enum(["P0", "P1", "P2"]).describe("Priority level from P0 (critical) to P2 (low)"),
    assignees: z.array(z.string()).describe("GitHub usernames to assign to the issue, or an empty array if none"),
});

export type GeneratedIssue = z.infer<typeof IssueSchema>;

export async function generateIssuePlan(prompt: string, onThought?: (thought: string) => void) {
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is missing. Check your system environment.");
    }

    // Initial analysis
    onThought?.("Deconstructing user intent...");
    onThought?.(`Analyzing task: "${prompt.substring(0, 50)}${prompt.length > 50 ? "..." : ""}"`);

    // Determining labels and priority
    onThought?.("Determining appropriate labels and priority levels...");

    const completion = await (openai.chat.completions as any).create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `You are a Senior AI Systems Architect. 
        Your task is to transform natural language descriptions into structured GitHub issues. 
        Follow these rules:
        1. Analyze the urgency to determine the priority (P0, P1, P2).
        2. Extract relevant labels based on common engineering practices.
        3. Write a comprehensive Markdown body including:
           - Description
           - Proposed Solution / Tasks
           - Acceptance Criteria
        4. Focus on clarity and technical accuracy.`
            },
            { role: "user", content: prompt },
        ],
        response_format: zodResponseFormat(IssueSchema, "github_issue"),
    });

    const content = completion.choices[0].message.content;
    if (!content) {
        throw new Error("Failed to get content from OpenAI.");
    }
    const issue = JSON.parse(content) as GeneratedIssue;

    if (!issue) {
        throw new Error("Failed to parse structured output from OpenAI.");
    }

    onThought?.(`Identified priority: ${issue.priority}`);
    onThought?.(`Recommended labels: ${issue.labels.join(", ")}`);
    onThought?.("Finalizing Markdown body...");

    return issue;
}
