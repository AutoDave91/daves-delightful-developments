"use client";

import { useState, useEffect } from "react";
import { X, Coffee, ExternalLink, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const PRESET_AMOUNTS = [
    { amount: 3, label: "$3", note: "A quick coffee" },
    { amount: 5, label: "$5", note: "Slice of pizza" },
    { amount: 10, label: "$10", note: "Fuel a whole session" },
];

export default function TipJarModal({ isOpen, onClose, project }) {
    const [selectedAmount, setSelectedAmount] = useState(5);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !project?.support) return null;

    const { support, creator, title } = project;
    const creatorName = creator?.name || "the creator";
    const isPWYW = support.mode === "pwyw";
    const isPatreon = support.provider === "patreon";
    const hasPresetLinks =
        !isPatreon && !isPWYW && support.links && Object.keys(support.links).length > 0;

    const checkoutUrl = hasPresetLinks ? support.links[selectedAmount] : support.url;

    const heading = isPWYW ? `Pay What You Want` : `Support ${creatorName}`;
    const bodyCopy = isPWYW
        ? `${title} is made by ${creatorName}. Grab it for free or pitch in whatever it's worth to you—every bit supports future updates.`
        : `Everything here is free to use and open source. If ${title} saved you prep time at the table, a tip goes straight to ${creatorName}.`;

    const buttonLabel = isPatreon
        ? `Support ${creatorName} on Patreon`
        : isPWYW
            ? `Continue to Stripe`
            : hasPresetLinks
                ? `Tip $${selectedAmount} with Stripe`
                : `Tip ${creatorName} with Stripe`;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="support-modal-title"
        >
            <div
                className="relative w-full max-w-md rounded-2xl bg-white border border-amber-400/40 shadow-2xl p-6 md:p-8 text-left"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-amber-50 transition-colors"
                    aria-label="Close modal"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-400/30 text-teal-600">
                        {isPWYW ? (
                            <Sparkles className="w-6 h-6" />
                        ) : (
                            <Coffee className="w-6 h-6" />
                        )}
                    </div>
                    <div>
                        <h3 id="support-modal-title" className="text-xl font-bold text-slate-800">
                            {heading}
                        </h3>
                        <p className="text-xs text-slate-500">
                            {title} • Created by {creatorName}
                        </p>
                    </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">{bodyCopy}</p>

                {hasPresetLinks && (
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {PRESET_AMOUNTS.map(({ amount, label, note }) => {
                            const isSelected = selectedAmount === amount;
                            return (
                                <button
                                    key={amount}
                                    type="button"
                                    onClick={() => setSelectedAmount(amount)}
                                    className={`p-3 rounded-xl border text-center transition-all ${isSelected
                                            ? "bg-teal-600 border-teal-600 text-amber-50 shadow-md"
                                            : "bg-amber-50/40 border-amber-400/30 text-slate-800 hover:border-teal-500/50"
                                        }`}
                                >
                                    <div className="text-lg font-bold">{label}</div>
                                    <div
                                        className={`text-[11px] mt-0.5 ${isSelected ? "text-amber-50/85" : "text-slate-500"
                                            }`}
                                    >
                                        {note}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}

                {checkoutUrl ? (
                    <Button className="w-full bg-teal-600 hover:bg-orange-500 text-amber-50 py-6 rounded-xl shadow-md text-base transition-all">
                        <a
                            href={checkoutUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full"
                        >
                            <Heart className="w-4 h-4 shrink-0" />
                            <span>{buttonLabel}</span>
                            <ExternalLink className="w-4 h-4 shrink-0 opacity-80" />
                        </a>
                    </Button>
                ) : (
                    <p className="text-center text-sm text-slate-500 italic py-2">
                        Support link coming soon.
                    </p>
                )}

                <p className="text-[11px] text-center text-slate-400 mt-4">
                    {isPatreon
                        ? `Opens ${creatorName}'s Patreon page in a new tab.`
                        : "Secure checkout powered by Stripe."}
                </p>
            </div>
        </div>
    );
}