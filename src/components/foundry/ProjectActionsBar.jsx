"use client";

import { useState } from "react";
import {
    FolderGit2,
    ExternalLink,
    Copy,
    Check,
    Coffee,
    Sparkles,
    Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TipJarModal from "./TipJarModal";

export default function ProjectActionsBar({ project, children }) {
    const [copiedManifest, setCopiedManifest] = useState(false);
    const [isTipOpen, setIsTipOpen] = useState(false);

    const handleCopyManifest = async () => {
        if (!project.manifestUrl) return;
        try {
            await navigator.clipboard.writeText(project.manifestUrl);
        } catch {
            const textarea = document.createElement("textarea");
            textarea.value = project.manifestUrl;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
        }
        setCopiedManifest(true);
        setTimeout(() => setCopiedManifest(false), 2000);
    };

    const hasSupport = Boolean(project.support?.mode);
    const isPWYW = project.support?.mode === "pwyw";

    return (
        <>
            <div className="flex flex-wrap items-center justify-center gap-3">
                {project.downloadUrl && (
                    <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-5 py-5 rounded-xl shadow-md transition-all">
                        <a
                            href={project.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2"
                        >
                            <Download className="w-4 h-4 shrink-0" />
                            <span>{project.downloadLabel || "Download"}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                        </a>
                    </Button>
                )}

                {project.repoUrl && (
                    <Button
                        variant={project.downloadUrl ? "outline" : "default"}
                        className={
                            project.downloadUrl
                                ? "bg-white/90 hover:bg-white border-amber-400/40 text-slate-800 px-5 py-5 rounded-xl shadow-sm transition-all"
                                : "bg-teal-600 hover:bg-orange-500 text-amber-50 px-5 py-5 rounded-xl shadow-md transition-all"
                        }
                    >
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2"
                        >
                            <FolderGit2
                                className={`w-4 h-4 shrink-0 ${project.downloadUrl ? "text-teal-600" : ""
                                    }`}
                            />
                            <span>View on GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                        </a>
                    </Button>
                )}

                {project.manifestUrl && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleCopyManifest}
                        className="bg-white/90 hover:bg-white border-amber-400/40 text-slate-800 px-5 py-5 rounded-xl shadow-sm inline-flex items-center gap-2"
                    >
                        {copiedManifest ? (
                            <>
                                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>Manifest Copied!</span>
                            </>
                        ) : (
                            <>
                                <Copy className="w-4 h-4 text-teal-600 shrink-0" />
                                <span>Copy Manifest</span>
                            </>
                        )}
                    </Button>
                )}

                {hasSupport && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsTipOpen(true)}
                        className="bg-white/90 hover:bg-amber-50 border-amber-400/40 text-slate-800 px-5 py-5 rounded-xl shadow-sm inline-flex items-center gap-2"
                    >
                        {isPWYW ? (
                            <>
                                <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
                                <span>Pay What You Want</span>
                            </>
                        ) : (
                            <>
                                <Coffee className="w-4 h-4 text-orange-500 shrink-0" />
                                <span>Tip Jar</span>
                            </>
                        )}
                    </Button>
                )}

                {children}
            </div>

            {hasSupport && (
                <TipJarModal
                    isOpen={isTipOpen}
                    onClose={() => setIsTipOpen(false)}
                    project={project}
                />
            )}
        </>
    );
}