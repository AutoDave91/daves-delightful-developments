"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cookie, X } from "lucide-react";

const GA_ID = "G-XP453V2ENB";
const CONSENT_KEY = "ddd-analytics-consent"; // "granted" | "denied"

function getCookie(name) {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    return match ? match[2] : null;
}

export default function AnalyticsWithConsent() {
    const [shouldTrack, setShouldTrack] = useState(false);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // 1. Respect browser Global Privacy Control (GPC) signal automatically
        if (navigator.globalPrivacyControl) {
            setShouldTrack(false);
            setShowBanner(false);
            return;
        }

        // 2. Check if the visitor already made a choice
        const savedConsent = localStorage.getItem(CONSENT_KEY);
        if (savedConsent === "granted") {
            setShouldTrack(true);
            setShowBanner(false);
            return;
        }
        if (savedConsent === "denied") {
            setShouldTrack(false);
            setShowBanner(false);
            return;
        }

        // 3. No saved choice yet — check country from middleware
        const country = getCookie("ddd-country") || "US";
        const isUS = country === "US";

        if (isUS) {
            // US: Opt-out model (track by default, no banner)
            setShouldTrack(true);
            setShowBanner(false);
        } else {
            // Non-US: Opt-in model (block until user clicks Accept)
            setShouldTrack(false);
            setShowBanner(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem(CONSENT_KEY, "granted");
        setShouldTrack(true);
        setShowBanner(false);
    };

    const handleDecline = () => {
        localStorage.setItem(CONSENT_KEY, "denied");
        setShouldTrack(false);
        setShowBanner(false);
    };

    return (
        <>
            {/* Only mount GA4 when tracking is allowed */}
            {shouldTrack && <GoogleAnalytics gaId={GA_ID} />}

            {/* Opt-in banner (only shown to non-US visitors who haven't chosen) */}
            {showBanner && (
                <div className="fixed bottom-4 left-4 right-4 z-50 flex justify-center">
                    <div className="max-w-2xl w-full rounded-2xl bg-slate-800 text-amber-50 border border-amber-400/30 shadow-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="p-2.5 rounded-xl bg-teal-600/20 text-teal-400 shrink-0">
                            <Cookie className="w-5 h-5" />
                        </div>

                        <div className="flex-1 text-sm leading-relaxed text-amber-50/90">
                            We use privacy-friendly analytics cookies to understand site traffic and improve your experience. See our{" "}
                            <Link
                                href="/privacy"
                                className="underline decoration-teal-400/60 text-teal-300 hover:text-amber-200 transition-colors"
                            >
                                Privacy Policy
                            </Link>{" "}
                            for details.
                        </div>

                        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                            <Button
                                type="button"
                                onClick={handleDecline}
                                className="bg-white/10 border border-amber-50/30 text-amber-50 hover:bg-white/20 hover:text-amber-50 rounded-xl px-4 py-2 text-sm"
                            >
                                Decline
                            </Button>
                            <Button
                                type="button"
                                onClick={handleAccept}
                                className="bg-teal-600 hover:bg-orange-500 text-amber-50 rounded-xl px-4 py-2 text-sm font-semibold shadow-sm"
                            >
                                Accept
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}