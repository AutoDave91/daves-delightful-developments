// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//     Dices,
//     Terminal,
//     ArrowRight,
//     FolderGit2,
//     ExternalLink,
//     Sparkles,
//     Wrench,
//     Copy,
//     Check,
//     Radio,
//     SunMedium
// } from "lucide-react";

// const PROJECTS = [
//     {
//         slug: "/foundry/daves-little-details",
//         title: "Dave's Little Details",
//         category: "Macro Pack",
//         status: "Live",
//         description:
//             "A growing collection of ready-to-use Foundry VTT macros synced straight from GitHub. Browse by pack, search the code, and copy scripts directly into your hotbar.",
//         repoUrl: "https://github.com/AutoDave91/Daves-Little-Details/tree/main",
//         manifestUrl:
//             "https://github.com/AutoDave91/Daves-Little-Details/releases/latest/download/module.json",
//         icon: Terminal,
//         ctaLabel: "Browse Macros",
//     }, {
//         slug: null,
//         title: "PF2e Live Broadcast Bridge",
//         category: "Module",
//         status: "Planned",
//         description:
//             "A Foundry VTT companion module that pairs with a custom Discord audio bot to drive reactive OBS speaking overlays and a live party status dashboard. Automatically swaps rosters across rotating campaigns and links companions with their main characters.",
//         repoUrl: null,
//         manifestUrl: null,
//         icon: Radio,
//         ctaLabel: null,
//     }, {
//         slug: null,
//         title: "No Washout Tokens",
//         category: "Module",
//         status: "Planned",
//         description:
//             "A lightweight, opt-in Foundry VTT module that keeps token artwork crisp and readable above bright or colored lights while preserving neutral dimming in dim light and darkness. Designed with zero overhead for players who leave it disabled.",
//         footerNote: "In development — release details coming soon.",
//         repoUrl: null,
//         manifestUrl: null,
//         icon: SunMedium,
//         ctaLabel: null,
//     },
// ];

// export default function FoundryHubPage() {
//     const [copiedSlug, setCopiedSlug] = useState(null);

//     const handleCopyManifest = async (slug, url) => {
//         try {
//             await navigator.clipboard.writeText(url);
//             setCopiedSlug(slug);
//             setTimeout(() => {
//                 setCopiedSlug((prev) => (prev === slug ? null : prev));
//             }, 2000);
//         } catch (err) {
//             console.error("Failed to copy manifest URL:", err);
//         }
//     };

//     return (
//         <main className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-400 text-slate-800">
//             {/* Hero Section */}
//             <section className="flex flex-col items-center text-center px-6 pt-36 pb-16">
//                 <motion.div
//                     initial={{ opacity: 0, y: 15 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5 }}
//                     className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-amber-400/30 text-teal-700 text-sm font-semibold mb-6 shadow-sm"
//                 >
//                     <Dices className="w-4 h-4" />
//                     Foundry VTT Creations
//                 </motion.div>

//                 <motion.h1
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.7 }}
//                     className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight"
//                 >
//                     The <span className="text-teal-600">Foundry</span>
//                 </motion.h1>

//                 <motion.p
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: 0.2 }}
//                     className="text-xl max-w-2xl text-slate-800/80 leading-relaxed"
//                 >
//                     Custom JavaScript modules, macro packs, and GitHub-synced automation tools. Built for smoother tabletop games—and as a public sandbox for clean, interactive code.
//                 </motion.p>
//             </section>

//             {/* Projects Grid */}
//             <section className="px-6 py-20 bg-white shadow-inner border-y border-amber-400/30">
//                 <div className="max-w-5xl mx-auto">
//                     <div className="mb-12">
//                         <h2 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-2">
//                             Projects &amp; Packs
//                         </h2>
//                         <h3 className="text-3xl font-bold text-slate-800">
//                             Pick a tool to explore
//                         </h3>
//                     </div>

//                     <div className="grid md:grid-cols-2 gap-8">
//                         {PROJECTS.map((project, index) => {
//                             const Icon = project.icon;
//                             const isCopied = copiedSlug === project.slug;
//                             const isLive = project.status === "Live";

//                             return (
//                                 <motion.div
//                                     key={project.slug || project.title}
//                                     initial={{ opacity: 0, y: 20 }}
//                                     animate={{ opacity: 1, y: 0 }}
//                                     transition={{ duration: 0.4, delay: index * 0.1 }}
//                                 >
//                                     <Card
//                                         className={`h-full rounded-2xl transition-all flex flex-col ${isLive
//                                             ? "shadow-md bg-amber-50/40 border-amber-400/30 hover:border-teal-500/50 hover:shadow-lg"
//                                             : "border-2 border-dashed border-amber-400/40 bg-amber-50/20"
//                                             }`}
//                                     >
//                                         <CardContent className="p-8 flex flex-col h-full">
//                                             <div className="flex items-start justify-between gap-4 mb-5">
//                                                 <div
//                                                     className={`p-3 rounded-xl bg-white border border-amber-400/30 shadow-sm ${isLive ? "text-teal-600" : "text-slate-500"
//                                                         }`}
//                                                 >
//                                                     <Icon className="w-6 h-6" />
//                                                 </div>
//                                                 <div className="flex items-center gap-2">
//                                                     <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-amber-400/30 text-slate-600">
//                                                         {project.category}
//                                                     </span>
//                                                     <span
//                                                         className={`px-3 py-1 rounded-full text-xs font-semibold ${isLive
//                                                             ? "bg-teal-600 text-amber-50"
//                                                             : "bg-amber-200/70 text-slate-700"
//                                                             }`}
//                                                     >
//                                                         {project.status}
//                                                     </span>
//                                                 </div>
//                                             </div>

//                                             <h4 className="text-2xl font-bold text-slate-800 mb-3">
//                                                 {project.title}
//                                             </h4>
//                                             <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
//                                                 {project.description}
//                                             </p>

//                                             <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-amber-400/20">
//                                                 {isLive && project.slug ? (
//                                                     <>
//                                                         <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-5 py-5 rounded-xl shadow-sm transition-all">
//                                                             <Link
//                                                                 href={project.slug}
//                                                                 className="inline-flex items-center gap-2"
//                                                             >
//                                                                 <span>{project.ctaLabel}</span>
//                                                                 <ArrowRight className="w-4 h-4 shrink-0" />
//                                                             </Link>
//                                                         </Button>

//                                                         {project.repoUrl && (
//                                                             <Button
//                                                                 variant="outline"
//                                                                 className="bg-white hover:bg-amber-50 border-amber-400/40 text-slate-700 px-4 py-5 rounded-xl"
//                                                             >
//                                                                 <a
//                                                                     href={project.repoUrl}
//                                                                     target="_blank"
//                                                                     rel="noopener noreferrer"
//                                                                     className="inline-flex items-center gap-2"
//                                                                 >
//                                                                     <FolderGit2 className="w-4 h-4 text-teal-600 shrink-0" />
//                                                                     <span>GitHub</span>
//                                                                     <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
//                                                                 </a>
//                                                             </Button>
//                                                         )}

//                                                         {project.manifestUrl && (
//                                                             <Button
//                                                                 type="button"
//                                                                 variant="outline"
//                                                                 onClick={() =>
//                                                                     handleCopyManifest(
//                                                                         project.slug,
//                                                                         project.manifestUrl
//                                                                     )
//                                                                 }
//                                                                 className="bg-white hover:bg-amber-50 border-amber-400/40 text-slate-700 px-4 py-5 rounded-xl inline-flex items-center gap-2"
//                                                             >
//                                                                 {isCopied ? (
//                                                                     <>
//                                                                         <Check className="w-4 h-4 text-teal-600 shrink-0" />
//                                                                         <span>Copied!</span>
//                                                                     </>
//                                                                 ) : (
//                                                                     <>
//                                                                         <Copy className="w-4 h-4 text-teal-600 shrink-0" />
//                                                                         <span>Copy Manifest</span>
//                                                                     </>
//                                                                 )}
//                                                             </Button>
//                                                         )}
//                                                     </>
//                                                 ) : (
//                                                     <span className="text-sm text-slate-500 italic">
//                                                         {project.footerNote || "In planning & architecture — release details coming soon."}
//                                                     </span>
//                                                 )}
//                                             </div>
//                                         </CardContent>
//                                     </Card>
//                                 </motion.div>
//                             );
//                         })}

//                         {/* Coming Soon Card */}
//                         <motion.div
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.4, delay: PROJECTS.length * 0.1 }}
//                         >
//                             <Card className="h-full rounded-2xl border-2 border-dashed border-amber-400/50 bg-amber-50/20 flex flex-col">
//                                 <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full min-h-[260px]">
//                                     <div className="p-3 rounded-xl bg-white border border-amber-400/30 text-amber-500 mb-4 shadow-sm">
//                                         <Sparkles className="w-6 h-6" />
//                                     </div>
//                                     <h4 className="text-xl font-bold text-slate-800 mb-2">
//                                         More in the Workshop
//                                     </h4>
//                                     <p className="text-slate-600 text-sm max-w-xs leading-relaxed">
//                                         New Foundry modules, macro packs, and quality-of-life tools are on the way. Check back soon!
//                                     </p>
//                                 </CardContent>
//                             </Card>
//                         </motion.div>
//                     </div>
//                 </div>
//             </section>

//             {/* Bottom CTA */}
//             <section className="flex flex-col items-center text-center px-6 py-20 bg-gradient-to-t from-amber-400 to-amber-300 shadow-2xl">
//                 <Wrench className="w-10 h-10 text-teal-700 mb-4" />
//                 <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
//                     Have an Idea for a Tool or Macro?
//                 </h2>
//                 <p className="text-lg max-w-xl text-slate-800/80 mb-8">
//                     Whether it&apos;s a custom Foundry script or a website built with care, let&apos;s build something great together.
//                 </p>
//                 <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-8 py-6 rounded-xl shadow-lg text-lg transition-all transform hover:scale-105">
//                     <a href="mailto:david@davesdelightful.dev">Let&apos;s Chat</a>
//                 </Button>
//             </section>
//         </main>
//     );
// }