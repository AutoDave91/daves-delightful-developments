"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout, Zap, Settings, CheckCircle2, ArrowRight, ChevronDown, HelpCircle } from "lucide-react";

export default function ServicesPage() {
    const [activeIdx, setActiveIdx] = useState(null);
    const tiers = [
        {
            title: "The Foundational Home",
            subtitle: "Best for Small Business & Creators",
            icon: <Layout className="w-10 h-10 text-teal-600" />,
            platform: "Webflow",
            features: [
                "Custom Brand-First Design",
                "Responsive Mobile Optimization",
                "Easy self-editing",
                "On-Page SEO Fundamentals",
                "Easy CMS for Blogs/Teams/etc",
                "Domain & Hosting Configuration"
            ],
            cta: "Start Your Build",
            highlight: false
        },
        {
            title: "The Engineered App",
            subtitle: "Best for Startups & Scale-ups",
            icon: <Zap className="w-10 h-10 text-teal-600" />,
            platform: "Next.js / React",
            features: [
                "Extreme Performance & Speed",
                "Custom API Integrations",
                "Advanced Dynamic Content",
                "Server-Side Rendering (SSR)",
                "Scalable Technical Architecture"
            ],
            cta: "Build for Performance",
            highlight: false
        },
        {
            title: "The Stewardship Plan",
            subtitle: "Best for Long-Term Growth",
            icon: <Settings className="w-10 h-10 text-teal-600" />,
            platform: "Ongoing Retainer",
            features: [
                "Adds onto your existing or new site",
                "Proactive Health Monitoring",
                "Priority Feature Expansion"
            ],
            cta: "Partner for Growth",
            highlight: true
        },
        {
            title: "Digital Concierge",
            subtitle: "A smart funnel solution to your contact forms.",
            icon: <Layout className="w-10 h-10 text-teal-600" />,
            platform: "Webflow / Next.js / React",
            features: [

            ],
            cta: "Add Functionality",
            highlight: false
        },
    ];
    const faqs = [
        {
            question: "What exactly is a 'Stewardship Plan' (Retainer)?",
            answer: "Think of it as having a 'Digital Groundskeeper.' I don't just build your site and disappear. I proactively monitor your site's health, manage security updates, and handle technical expansions (like new integrations) so your digital home grows alongside your business."
        },
        {
            question: "Why Webflow for some projects and Next.js for others?",
            answer: "It’s about choosing the right building materials. Webflow is ideal for design-forward sites that you want to manage yourself. Next.js is for high-performance applications that require custom logic, complex integrations, and lightning-fast speed."
        },
        {
            question: "Do I actually own my website and code?",
            answer: "100%. No technical gatekeeping here. You own the 'keys' to your digital home. While I am happy to maintain it for you, you have full ownership and access to everything I build."
        },
        {
            question: "Can you connect my site to tools like Marketo or Calendly?",
            answer: "Absolutely. I specialize in making your website the hardest-working member of your team. I can build custom routing logic that takes a user from a form response directly to a specific Calendly booking or Marketo lead-track."
        },
        {
            question: "What happens if I need a new feature later?",
            answer: "That's the beauty of our partnership. Whether you're on a retainer or just reaching back out, I build with 'Scalable Integrity'—meaning the code is structured so that adding a new room to your digital home is a smooth, delightful process."
        }
    ];

    return (
        <main className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-400 text-slate-800 pb-24">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center px-6 pt-36 pb-20">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight"
                >
                    Specialized <span className="text-teal-600">Solutions</span>
                </motion.h1>
                <p className="text-xl max-w-2xl text-slate-800/80 leading-relaxed">
                    Whether you need a welcoming front porch for your brand or a high-performance
                    engine for your business, I build with heart and technical integrity.
                </p>
            </section>

            {/* Services Grid */}
            <section className="px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    {tiers.map((tier, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="h-full"
                        >
                            <Card className={`relative h-full flex flex-col border-2 transition-all duration-300 overflow-visible ${tier.highlight
                                ? "border-teal-600 shadow-2xl scale-105 z-10 bg-white"
                                : "border-amber-400/20 bg-white/90"
                                }`}>
                                {tier.highlight && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-600 text-amber-50 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap">
                                        Most Requested
                                    </div>
                                )}

                                {/* Header Replacement */}
                                <div className="pt-10 pb-6 px-8 text-center">
                                    <div className="flex justify-center mb-4">{tier.icon}</div>
                                    <h3 className="text-2xl font-bold text-slate-800">{tier.title}</h3>
                                    <p className="text-slate-500 text-sm mt-1">{tier.subtitle}</p>
                                </div>

                                <CardContent className="flex-grow px-8">
                                    <div className="mb-6 py-2 border-y border-amber-100 flex justify-center items-center">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mr-2">Core Tech:</span>
                                        <span className="font-mono text-xs text-teal-700 font-bold">{tier.platform}</span>
                                    </div>

                                    <ul className="space-y-4 mb-8">
                                        {tier.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-700">
                                                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <div className="p-8 mt-auto">
                                    <Button className={`w-full py-6 rounded-xl font-bold transition-all flex gap-2 ${tier.highlight
                                        ? "bg-teal-600 hover:bg-orange-500 text-amber-50"
                                        : "bg-slate-800 hover:bg-teal-600 text-amber-50"
                                        }`}>
                                        {tier.cta} <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Integration Philosophy */}
            <section className="mt-24 px-6 max-w-5xl mx-auto text-center">
                <div className="p-12 rounded-3xl bg-white/40 backdrop-blur-sm border border-white/50 shadow-inner">
                    <h2 className="text-3xl font-bold mb-6 text-slate-800">"The Delightful Standard"</h2>
                    <p className="text-lg text-slate-700 leading-relaxed italic max-w-3xl mx-auto">
                        "I don't just hand over a zip file and walk away. Every service I offer is built
                        on the belief that your digital home should be as reliable as it is beautiful.
                        If it's not delightful for you and your customers, it's not finished."
                    </p>
                </div>
            </section>
            <section className="mt-20 px-6 py-24 bg-white/50 backdrop-blur-sm border-t border-amber-400/20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <HelpCircle className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold text-slate-800">Common Questions</h2>
                        <p className="text-slate-600 mt-2">Everything you need to know about building together.</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div
                                key={idx}
                                className="border border-amber-400/20 rounded-2xl bg-white overflow-hidden shadow-sm"
                            >
                                <button
                                    onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-amber-50 transition-colors"
                                >
                                    <span className="font-bold text-slate-800">{faq.question}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-teal-600 transition-transform duration-300 ${activeIdx === idx ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {activeIdx === idx && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-amber-50 pt-4">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}