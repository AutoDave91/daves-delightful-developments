"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Copy,
    Check,
    Search,
    Code2,
    FolderGit2,
    RefreshCw,
    ExternalLink,
    AlertCircle,
    Terminal,
    Link2,
} from "lucide-react";

const REPO_OWNER = "AutoDave91";
const REPO_NAME = "Dave-s-Little-Details";
const REPO_BRANCH = "main";
const GITHUB_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}/tree/${REPO_BRANCH}`;

const IGNORED_FILES = new Set(["readme.md", "license", ".gitignore", ".gitattributes", ".ds_store"]);
const IGNORED_EXTS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".ico", ".pdf", ".zip"]);

function getExt(filename) {
    const idx = filename.lastIndexOf(".");
    return idx !== -1 ? filename.slice(idx).toLowerCase() : "";
}

function slugify(filename) {
    const withoutExt = filename.replace(/\.[^/.]+$/, "");
    return withoutExt
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export default function FoundryPage() {
    const [macros, setMacros] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFolder, setSelectedFolder] = useState("All");
    const [copiedPath, setCopiedPath] = useState(null);
    const [copiedLinkId, setCopiedLinkId] = useState(null);
    const [highlightedId, setHighlightedId] = useState(null);

    const fetchMacros = async () => {
        setLoading(true);
        setError(null);
        try {
            const treeRes = await fetch(
                `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/git/trees/${REPO_BRANCH}?recursive=1`
            );

            if (!treeRes.ok) {
                if (treeRes.status === 403) {
                    throw new Error("GitHub API rate limit reached. Please try again in a few minutes.");
                }
                throw new Error(`Could not load repository (${treeRes.status}).`);
            }

            const treeData = await treeRes.json();
            const files = (treeData.tree || []).filter((item) => {
                if (item.type !== "blob") return false;
                if (!item.path.includes("/")) return false; // skip root-level files
                const name = item.path.split("/").pop()?.toLowerCase() || "";
                const ext = getExt(name);
                if (IGNORED_FILES.has(name) || IGNORED_EXTS.has(ext)) return false;
                return true;
            });

            const usedIds = new Map();

            const loadedMacros = await Promise.all(
                files.map(async (file) => {
                    const encodedPath = file.path
                        .split("/")
                        .map((part) => encodeURIComponent(part))
                        .join("/");
                    const rawUrl = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${REPO_BRANCH}/${encodedPath}`;
                    const res = await fetch(rawUrl);
                    const content = res.ok ? await res.text() : "// Failed to load script content.";

                    const parts = file.path.split("/");
                    const name = parts.pop() || file.path;
                    const folder = parts.length > 0 ? parts.join(" / ") : "Root";

                    // Generate a unique, URL-safe ID matching the macro name
                    const baseId = slugify(name) || "macro";
                    const count = usedIds.get(baseId) || 0;
                    usedIds.set(baseId, count + 1);
                    const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

                    return {
                        id,
                        path: file.path,
                        name,
                        folder,
                        ext: getExt(name).replace(".", "").toUpperCase() || "SCRIPT",
                        content,
                        htmlUrl: `https://github.com/${REPO_OWNER}/${REPO_NAME}/blob/${REPO_BRANCH}/${encodedPath}`,
                    };
                })
            );

            setMacros(loadedMacros);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMacros();
    }, []);

    // Scroll to the card matching the URL #hash once macros finish loading
    useEffect(() => {
        if (loading || macros.length === 0) return;

        const scrollToHash = () => {
            const hash = window.location.hash.replace("#", "").toLowerCase();
            if (!hash) return;

            const el = document.getElementById(hash);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                setHighlightedId(hash);
                setTimeout(() => {
                    setHighlightedId((prev) => (prev === hash ? null : prev));
                }, 2500);
            }
        };

        // Wait a tick for Framer Motion cards to mount into the DOM
        const timer = setTimeout(scrollToHash, 150);
        window.addEventListener("hashchange", scrollToHash);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("hashchange", scrollToHash);
        };
    }, [loading, macros]);

    const folders = useMemo(() => {
        const unique = Array.from(new Set(macros.map((m) => m.folder))).sort();
        return ["All", ...unique];
    }, [macros]);

    const filteredMacros = useMemo(() => {
        return macros.filter((m) => {
            const matchesFolder = selectedFolder === "All" || m.folder === selectedFolder;
            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                m.name.toLowerCase().includes(q) ||
                m.folder.toLowerCase().includes(q) ||
                m.content.toLowerCase().includes(q);
            return matchesFolder && matchesSearch;
        });
    }, [macros, selectedFolder, searchQuery]);

    const copyText = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const textarea = document.createElement("textarea");
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
        }
    };

    const handleCopy = async (path, content) => {
        await copyText(content);
        setCopiedPath(path);
        setTimeout(() => {
            setCopiedPath((prev) => (prev === path ? null : prev));
        }, 2000);
    };

    const handleCopyLink = async (id) => {
        const url = `${window.location.origin}${window.location.pathname}#${id}`;
        window.history.replaceState(null, "", `#${id}`);
        await copyText(url);
        setCopiedLinkId(id);
        setTimeout(() => {
            setCopiedLinkId((prev) => (prev === id ? null : prev));
        }, 2000);
    };

    return (
        <main className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-400 text-slate-800">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center px-6 pt-36 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-amber-400/30 text-teal-700 text-sm font-semibold mb-6 shadow-sm"
                >
                    <Terminal className="w-4 h-4" />
                    Dave&apos;s Little Details
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight"
                >
                    The <span className="text-teal-600">Foundry</span> Fun
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl max-w-2xl text-slate-800/80 leading-relaxed mb-8"
                >
                    Ready-to-use Foundry VTT macros synced straight from GitHub. Find what you need, hit copy, and drop it right into your game.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-6 py-5 rounded-xl shadow-md transition-all">
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2"
                        >
                            <FolderGit2 className="w-4 h-4 shrink-0" />
                            <span>View Repository on GitHub</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                        </a>
                    </Button>
                    <Button
                        variant="outline"
                        onClick={fetchMacros}
                        disabled={loading}
                        className="bg-white/90 hover:bg-white border-amber-400/40 text-slate-800 px-6 py-5 rounded-xl shadow-sm"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 text-teal-600 ${loading ? "animate-spin" : ""}`} />
                        Refresh Scripts
                    </Button>
                </motion.div>
            </section>

            {/* Search & Filter Band */}
            <section className="px-6 py-10 bg-white shadow-inner border-y border-amber-400/30">
                <div className="max-w-5xl mx-auto space-y-6">
                    <div className="relative">
                        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search macros by name, folder, or code..."
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-amber-400/40 bg-amber-50/40 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/50 transition-all"
                        />
                    </div>

                    {folders.length > 2 && (
                        <div className="flex flex-wrap items-center gap-2">
                            {folders.map((folder) => {
                                const isActive = selectedFolder === folder;
                                return (
                                    <button
                                        key={folder}
                                        onClick={() => setSelectedFolder(folder)}
                                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${isActive
                                            ? "bg-teal-600 text-amber-50 shadow-sm"
                                            : "bg-amber-50 text-slate-700 hover:bg-amber-100 border border-amber-400/30"
                                            }`}
                                    >
                                        {folder}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Quick Instructions Block */}
            <section className="px-6 py-10 bg-amber-50/60 border-b border-amber-400/20">
                <div className="max-w-5xl mx-auto">
                    <Card className="rounded-2xl shadow-sm bg-white border-amber-400/30">
                        <CardContent className="p-6 md:p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 rounded-lg bg-amber-50 text-teal-600 shrink-0">
                                    <Terminal className="w-5 h-5" />
                                </div>
                                <h2 className="text-xl font-bold text-slate-800">
                                    How to Add a Macro to Your Hotbar
                                </h2>
                            </div>

                            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-700">
                                <li className="flex gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-400/20">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-600 text-amber-50 font-bold text-xs shrink-0">
                                        1
                                    </span>
                                    <span>
                                        Hit <strong>Copy Script</strong> on any macro card below.
                                    </span>
                                </li>
                                <li className="flex gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-400/20">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-600 text-amber-50 font-bold text-xs shrink-0">
                                        2
                                    </span>
                                    <span>
                                        In Foundry VTT, click an empty slot on your bottom <strong>Macro Hotbar</strong>.
                                    </span>
                                </li>
                                <li className="flex gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-400/20">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-600 text-amber-50 font-bold text-xs shrink-0">
                                        3
                                    </span>
                                    <span>
                                        Give it a name and change the <strong>Type</strong> dropdown to <strong>Script</strong>.
                                    </span>
                                </li>
                                <li className="flex gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-400/20">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-600 text-amber-50 font-bold text-xs shrink-0">
                                        4
                                    </span>
                                    <span>
                                        Paste the code into the <strong>Command</strong> box and click <strong>Save Macro</strong>.
                                    </span>
                                </li>
                            </ol>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Macro Scripts Grid */}
            <section className="px-6 py-16 bg-amber-50/90 min-h-[45vh]">
                <div className="max-w-5xl mx-auto">
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-600">
                            <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mb-4" />
                            <p className="text-lg font-medium">Pulling macros from GitHub...</p>
                        </div>
                    )}

                    {!loading && error && (
                        <Card className="rounded-2xl shadow-md bg-white border-orange-300">
                            <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                                <AlertCircle className="w-10 h-10 text-orange-500" />
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">Couldn&apos;t Load Scripts</h3>
                                    <p className="text-slate-600">{error}</p>
                                </div>
                                <Button
                                    onClick={fetchMacros}
                                    className="bg-teal-600 hover:bg-orange-500 text-amber-50 rounded-xl"
                                >
                                    Try Again
                                </Button>
                            </CardContent>
                        </Card>
                    )}

                    {!loading && !error && filteredMacros.length === 0 && (
                        <div className="text-center py-16 text-slate-600">
                            <Code2 className="w-12 h-12 text-amber-400 mx-auto mb-3" />
                            <p className="text-lg font-semibold text-slate-700">No macros found</p>
                            <p className="text-sm mt-1">Try adjusting your search or folder filter.</p>
                        </div>
                    )}

                    {!loading && !error && filteredMacros.length > 0 && (
                        <div className="space-y-8">
                            <p className="text-sm font-medium text-slate-600">
                                Showing {filteredMacros.length} {filteredMacros.length === 1 ? "script" : "scripts"}
                            </p>

                            {filteredMacros.map((macro, index) => {
                                const isCopied = copiedPath === macro.path;
                                const isLinkCopied = copiedLinkId === macro.id;
                                const isHighlighted = highlightedId === macro.id;

                                return (
                                    <motion.div
                                        key={macro.path}
                                        id={macro.id}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
                                        className="scroll-mt-28"
                                    >
                                        <Card
                                            className={`rounded-2xl shadow-md bg-white overflow-hidden transition-all duration-500 ${isHighlighted
                                                ? "ring-4 ring-teal-500/60 border-teal-500"
                                                : "border-amber-400/20"
                                                }`}
                                        >
                                            {/* Card Header */}
                                            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-white border-b border-amber-400/20">
                                                <div className="flex items-center gap-3 min-w-0">
                                                    <div className="p-2 rounded-lg bg-amber-50 text-teal-600 shrink-0">
                                                        <Code2 className="w-5 h-5" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <h3 className="text-lg font-bold text-slate-800 truncate">
                                                            <a
                                                                href={`#${macro.id}`}
                                                                className="hover:text-teal-600 transition-colors"
                                                            >
                                                                {macro.name}
                                                            </a>
                                                        </h3>
                                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                                            <span>{macro.folder}</span>
                                                            <span>•</span>
                                                            <span className="font-semibold text-teal-600">{macro.ext}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 shrink-0">
                                                    <button
                                                        onClick={() => handleCopyLink(macro.id)}
                                                        className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-amber-50 transition-colors"
                                                        title={`Copy link to #${macro.id}`}
                                                    >
                                                        {isLinkCopied ? (
                                                            <Check className="w-4 h-4 text-emerald-600" />
                                                        ) : (
                                                            <Link2 className="w-4 h-4" />
                                                        )}
                                                    </button>
                                                    <a
                                                        href={macro.htmlUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-2 rounded-lg text-slate-500 hover:text-teal-600 hover:bg-amber-50 transition-colors"
                                                        title="Open file on GitHub"
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                    </a>
                                                    <Button
                                                        onClick={() => handleCopy(macro.path, macro.content)}
                                                        className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${isCopied
                                                            ? "bg-emerald-600 hover:bg-emerald-600 text-white"
                                                            : "bg-teal-600 hover:bg-orange-500 text-amber-50"
                                                            }`}
                                                    >
                                                        {isCopied ? (
                                                            <>
                                                                <Check className="w-4 h-4 mr-1.5" />
                                                                Copied!
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Copy className="w-4 h-4 mr-1.5" />
                                                                Copy Script
                                                            </>
                                                        )}
                                                    </Button>
                                                </div>
                                            </div>

                                            {/* Code Block */}
                                            <CardContent className="p-0">
                                                <pre className="bg-slate-900 text-amber-50/95 p-6 overflow-x-auto max-h-[28rem] text-sm font-mono leading-relaxed">
                                                    <code>{macro.content}</code>
                                                </pre>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="flex flex-col items-center text-center px-6 py-20 bg-gradient-to-t from-amber-400 to-amber-300 shadow-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                    Need a Custom Script or Site?
                </h2>
                <p className="text-lg max-w-xl text-slate-800/80 mb-8">
                    If you have an idea for a macro or need a digital home built with care, let&apos;s talk.
                </p>
                <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-8 py-6 rounded-xl shadow-lg text-lg transition-all transform hover:scale-105">
                    <a href="mailto:david@davesdelightful.dev">Let&apos;s Chat</a>
                </Button>
            </section>
        </main>
    );
}