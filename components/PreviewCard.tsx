"use client";

import { GeneratedIssue } from "@/lib/openai";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";
import { Terminal, Github, Tag, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PreviewCardProps {
    issue: GeneratedIssue;
    onConfirm: () => void;
    isPending: boolean;
}

export function PreviewCard({ issue, onConfirm, isPending }: PreviewCardProps) {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "P0": return "bg-red-500/10 text-red-500 border-red-500/20";
            case "P1": return "bg-orange-500/10 text-orange-500 border-orange-500/20";
            case "P2": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
            default: return "bg-zinc-500/10 text-zinc-500 border-zinc-500/20";
        }
    };

    return (
        <Card className="bg-zinc-950 border-zinc-800 text-zinc-300 font-mono shadow-2xl">
            <CardHeader className="border-b border-zinc-900 pb-4">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-zinc-500 text-xs uppercase tracking-widest">
                        <Terminal className="w-4 h-4" />
                        <span>Issue Preview</span>
                    </div>
                    <Badge variant="outline" className={getPriorityColor(issue.priority)}>
                        {issue.priority}
                    </Badge>
                </div>
                <CardTitle className="text-xl text-zinc-100 font-bold">
                    {issue.title}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                <div className="flex flex-wrap gap-2">
                    {issue.labels.map((label) => (
                        <Badge key={label} variant="secondary" className="bg-zinc-900 text-zinc-400 border-zinc-800 flex items-center gap-1">
                            <Tag className="w-3 h-3" />
                            {label}
                        </Badge>
                    ))}
                    {issue.assignees?.map((assignee) => (
                        <Badge key={assignee} variant="outline" className="text-zinc-500 border-zinc-800 flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {assignee}
                        </Badge>
                    ))}
                </div>

                <div className="prose prose-invert prose-zinc max-w-none text-zinc-400 leading-relaxed text-sm bg-zinc-950/50 p-4 rounded-lg border border-zinc-900 overflow-y-auto max-h-[400px]">
                    <ReactMarkdown>{issue.body}</ReactMarkdown>
                </div>

                <div className="pt-4 border-t border-zinc-900 flex justify-end">
                    <Button
                        onClick={onConfirm}
                        disabled={isPending}
                        className="bg-zinc-100 text-zinc-950 hover:bg-zinc-300 transition-colors font-bold"
                    >
                        {isPending ? (
                            <span className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-zinc-900 border-t-transparent animate-spin rounded-full" />
                                Executing...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <Github className="w-4 h-4" />
                                Create GitHub Issue
                            </span>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
