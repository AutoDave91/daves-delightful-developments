"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Cookie, Mail, ArrowLeft, RotateCcw } from "lucide-react";

const LAST_UPDATED = "December 29, 2026";
const CONSENT_KEY = "ddd-analytics-consent";

export default function PrivacyPage() {
    const handleResetConsent = () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem(CONSENT_KEY);
            window.location.reload();
        }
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
                    <ShieldCheck className="w-4 h-4" />
                    Plain-English Privacy
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 leading-tight"
                >
                    Privacy <span className="text-teal-600">Policy</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg max-w-2xl text-slate-800/80 leading-relaxed"
                >
                    We respect your privacy and keep things simple: we don&apos;t sell your
                    data, run invasive ads, or hide behind legal jargon.
                </motion.p>

                <p className="text-xs text-slate-600 mt-4 font-medium">
                    Last updated: {LAST_UPDATED}
                </p>
            </section>

            {/* Main Content */}
            <section className="px-6 py-16 bg-white shadow-inner border-y border-amber-400/30">
                <div className="max-w-3xl mx-auto space-y-10 text-slate-700 leading-relaxed">
                    {/* 1. Overview */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            1. Who We Are
                        </h2>
                        <p>
                            This policy applies to{" "}
                            <strong>Dave&apos;s Delightful Developments</strong>{" "}
                            (davesdelightful.dev). When you browse our site, explore our{" "}
                            <Link
                                href="/portfolio"
                                className="text-teal-700 underline decoration-teal-600/40 hover:text-orange-500 transition-colors"
                            >
                                portfolio
                            </Link>
                            , or check out our{" "}
                            <Link
                                href="/foundry"
                                className="text-teal-700 underline decoration-teal-600/40 hover:text-orange-500 transition-colors"
                            >
                                Foundry VTT workshop
                            </Link>
                            , we only collect the minimum information needed to keep the site
                            running smoothly and understand what visitors find helpful.
                        </p>
                    </div>

                    {/* 2. Information We Collect */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            2. Information We Collect
                        </h2>
                        <ul className="space-y-3 list-disc pl-5">
                            <li>
                                <strong>Basic Traffic Analytics (Cookieless):</strong> We use{" "}
                                <em>Vercel Web Analytics</em> to see aggregated page views,
                                device types, and general referral sources. It does not use
                                cookies or track you across other websites.
                            </li>
                            <li>
                                <strong>Google Analytics 4 (GA4):</strong> Depending on your
                                location and consent settings, we use Google Analytics to
                                understand how visitors navigate our pages. GA4 uses cookies to
                                measure traffic patterns and site engagement. We do not enable
                                ad remarketing or cross-site advertising features.
                            </li>
                            <li>
                                <strong>Direct Contact:</strong> If you email us at{" "}
                                <a
                                    href="mailto:david@davesdelightful.dev"
                                    className="text-teal-700 underline decoration-teal-600/40 hover:text-orange-500 transition-colors"
                                >
                                    david@davesdelightful.dev
                                </a>
                                , we receive your email address and whatever information you
                                choose to share so we can reply to your inquiry.
                            </li>
                        </ul>
                    </div>

                    {/* 3. Cookies & Regional Consent */}
                    <Card className="rounded-2xl bg-amber-50/60 border-amber-400/30 shadow-sm">
                        <CardContent className="p-6 space-y-3">
                            <div className="flex items-center gap-2 text-teal-700 font-bold text-lg">
                                <Cookie className="w-5 h-5" />
                                <h3>3. Cookies &amp; Consent Preferences</h3>
                            </div>
                            <p className="text-sm text-slate-700">
                                We store a lightweight, non-tracking cookie (
                                <code className="bg-white px-1.5 py-0.5 rounded border border-amber-400/30 text-xs">
                                    ddd-country
                                </code>
                                ) to determine your region so we can apply the right privacy
                                default:
                            </p>
                            <ul className="text-sm space-y-1.5 list-disc pl-5 text-slate-700">
                                <li>
                                    <strong>United States:</strong> Analytics runs by default on
                                    an opt-out basis unless your browser sends a{" "}
                                    <strong>Global Privacy Control (GPC)</strong> signal, which we
                                    honor automatically.
                                </li>
                                <li>
                                    <strong>Outside the United States (e.g., EU/UK):</strong>{" "}
                                    Google Analytics stays blocked by default until you actively
                                    click <strong>Accept</strong> on our consent banner.
                                </li>
                            </ul>
                            <div className="pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleResetConsent}
                                    className="bg-white hover:bg-amber-100/60 border-amber-400/40 text-slate-700 rounded-xl text-sm inline-flex items-center gap-2"
                                >
                                    <RotateCcw className="w-4 h-4 text-teal-600" />
                                    <span>Reset Cookie Preferences</span>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 4. How We Use Information */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            4. How We Use Your Information
                        </h2>
                        <p>
                            We use analytics data solely to improve site performance, understand
                            which projects and tools visitors find useful, and respond to
                            client or community messages. We{" "}
                            <strong>never sell, rent, or trade</strong> your personal
                            information to third parties.
                        </p>
                    </div>

                    {/* 5. Third-Party Links & Services */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            5. Third-Party Services, Payments &amp; Links
                        </h2>
                        <p className="mb-3">
                            Our site is hosted on <strong>Vercel</strong> and uses or links to
                            trusted third-party services for optional features:
                        </p>
                        <ul className="space-y-3 list-disc pl-5">
                            <li>
                                <strong>Stripe &amp; Patreon (Tips &amp; PWYW):</strong> If you
                                choose to support our open-source work through a tip jar,
                                pay-what-you-want (PWYW) download, or membership, payments are
                                processed directly by <strong>Stripe</strong> or{" "}
                                <strong>Patreon</strong>. We do not collect, process, or store
                                your credit card or banking information on our servers.
                            </li>
                            <li>
                                <strong>External Sites &amp; Partner Tools:</strong> We link to
                                external websites, including GitHub, client sites, Foundry VTT
                                resources, and partner creator websites (such as companion
                                desktop apps). Once you click through to an external site, that
                                site&apos;s own privacy policy applies.
                            </li>
                        </ul>
                    </div>

                    {/* 6. Your Rights & Contact */}
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            6. Your Choices &amp; Questions
                        </h2>
                        <p className="mb-4">
                            You can opt out of analytics tracking at any time by enabling{" "}
                            <strong>Global Privacy Control (GPC)</strong> in your browser,
                            declining cookies on the banner, or clearing cookies for this
                            site. If you have any questions or would like us to delete an
                            email thread or personal data you&apos;ve shared, reach out
                            anytime.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Button className="bg-teal-600 hover:bg-orange-500 text-amber-50 px-6 py-5 rounded-xl shadow-md transition-all">
                                <a
                                    href="mailto:david@davesdelightful.dev"
                                    className="inline-flex items-center gap-2"
                                >
                                    <Mail className="w-4 h-4" />
                                    <span>Contact Us</span>
                                </a>
                            </Button>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Back to Home</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Spacer matching site gradient */}
            <div className="h-12 bg-gradient-to-t from-amber-400 to-amber-300" />
        </main>
    );
}