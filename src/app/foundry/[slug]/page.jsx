"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Terminal, Radio, SunMedium, CheckCircle2, Dices } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjectBySlug } from "@/lib/foundryProjects";
import ProjectActionsBar from "@/components/foundry/ProjectActionsBar";
import MacroBrowser from "@/components/foundry/MacroBrowser";

const ICONS = {
    terminal: Terminal,
    radio: Radio,
    sun: SunMedium,
    dices: Dices,
};

export default function FoundryItemPage() {
    const params = useParams();
    const project = getProjectBySlug(params?.slug);

    if (!project) {
        notFound();
    }

    const Icon = ICONS[project.iconKey] || Terminal;
    const isMacroPack = project.category === "Macro Pack";

    return (
        <main className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-400 text-slate-800">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center px-6 pt-32 pb-16">
                <Link
                    href="/foundry"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-orange-500 transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to The Foundry
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-amber-400/30 text-teal-700 text-sm font-semibold mb-6 shadow-sm"
                >
                    <Icon className="w-4 h-4" />
                    {project.badge || project.category}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight max-w-4xl"
                >
                    {project.title}
                </motion.h1>

                {project.creator?.name && (
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-sm font-medium text-slate-600 -mt-3 mb-5"
                    >
                        Created by{" "}
                        {project.creator.url ? (
                            <a
                                href={project.creator.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-teal-700 font-semibold hover:text-orange-500 underline underline-offset-2 transition-colors"
                            >
                                {project.creator.name}
                            </a>
                        ) : (
                            <span className="text-slate-800 font-semibold">{project.creator.name}</span>
                        )}
                    </motion.p>
                )}

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl max-w-2xl text-slate-800/80 leading-relaxed mb-8"
                >
                    {project.longDescription || project.description}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <ProjectActionsBar project={project} />
                </motion.div>
            </section>

            {/* Body: Macro Pack vs Module */}
            {isMacroPack && project.repoOwner && project.repoName ? (
                <MacroBrowser
                    repoOwner={project.repoOwner}
                    repoName={project.repoName}
                    repoBranch={project.repoBranch}
                    macrosFolder={project.macrosFolder}
                />
            ) : (
                <section className="px-6 py-16 bg-amber-50/90 border-t border-amber-400/30 min-h-[40vh]">
                    <div className="max-w-4xl mx-auto space-y-8">
                        {project.manifestUrl && (
                            <Card className="rounded-2xl shadow-sm bg-white border-amber-400/30">
                                <CardContent className="p-6 md:p-8">
                                    <h2 className="text-xl font-bold text-slate-800 mb-3">
                                        How to Install in Foundry VTT
                                    </h2>
                                    <ol className="list-decimal list-inside space-y-2 text-slate-700 text-sm">
                                        <li>
                                            Click <strong>Copy Manifest</strong> above to grab the module URL.
                                        </li>
                                        <li>
                                            In Foundry VTT, go to <strong>Add-on Modules</strong> &rarr;{" "}
                                            <strong>Install Module</strong>.
                                        </li>
                                        <li>
                                            Paste the URL into <strong>Manifest URL</strong> and click{" "}
                                            <strong>Install</strong>.
                                        </li>
                                    </ol>
                                </CardContent>
                            </Card>
                        )}

                        {project.features?.length > 0 && (
                            <Card className="rounded-2xl shadow-sm bg-white border-amber-400/30">
                                <CardContent className="p-6 md:p-8">
                                    <h2 className="text-xl font-bold text-slate-800 mb-4">
                                        Planned Features
                                    </h2>
                                    <ul className="space-y-3">
                                        {project.features.map((feature) => (
                                            <li
                                                key={feature}
                                                className="flex items-start gap-3 text-slate-700"
                                            >
                                                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </section>
            )}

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