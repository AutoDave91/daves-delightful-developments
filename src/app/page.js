"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Globe, Home, Heart, Mail, Terminal, ArrowRight, Dices } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  const services = [
    {
      icon: <Globe className="w-10 h-10 text-teal-600" />,
      title: "Webflow Design",
      desc: "Elegant, responsive, and easy-to-manage sites for small businesses and creators.",
    },
    {
      icon: <Code className="w-10 h-10 text-teal-600" />,
      title: "Next.js Development",
      desc: "High-performance React apps and marketing sites with modern tooling.",
    },
    {
      icon: <Home className="w-10 h-10 text-teal-600" />,
      title: "Retainer Solutions",
      desc: "Allow us to grow with you, taking care of the website elements for you as you go.",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-400 text-slate-800">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 pt-36 pb-32">
        <Image
          src="/DDD_Logo.png"
          alt="DDD Logo"
          width={300}
          height={300}
          className="object-contain mb-4"
        />
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-bold text-slate-800 mb-4"
        >
          Dave’s Delightful Developments
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg max-w-2xl text-slate-800/80"
        >
          Crafting modern websites with warmth, care, and technical excellence.
          Built for businesses and families who believe thoughtful design makes a difference.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex gap-4"
        >
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 py-20 bg-white">
        <h2 className="text-3xl font-semibold text-center text-slate-800 mb-12">
          What We Build
        </h2>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <Card className="rounded-2xl shadow-md hover:shadow-lg transition bg-amber-50 border-amber-400/40">
                <CardContent className="flex flex-col items-center text-center p-8">
                  {service.icon}
                  <h3 className="text-xl font-semibold mt-4 text-slate-800">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-slate-800/80">{service.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Family Values Section */}
      <section id="values" className="px-6 py-20 bg-amber-50 border-t border-amber-400/40">
        <div className="max-w-5xl mx-auto text-center">
          <Heart className="w-12 h-12 text-teal-600 mx-auto mb-6" />
          <h2 className="text-3xl font-semibold text-slate-800 mb-4">
            Built on Family Values
          </h2>
          <p className="text-lg text-slate-800/80 max-w-2xl mx-auto">
            Every project is crafted with the same care and attention we’d give our own.
            We believe in building long-term relationships, not just websites —
            creating digital homes where your business and community can thrive.
          </p>
        </div>
      </section>

      {/* Beyond Work / The Foundry Section */}
      <section className="px-6 py-20 bg-white border-t border-amber-400/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Copy Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-400/40 text-teal-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <Dices className="w-3.5 h-3.5" />
              Work Hard, Roll Well
            </div>

            <h2 className="text-3xl font-semibold text-slate-800 mb-4">
              Where Code Meets Play
            </h2>

            <p className="text-lg text-slate-800/80 leading-relaxed mb-4">
              We believe great engineering comes from a genuine love of solving puzzles. When we aren’t building production web apps for businesses, we bring that same craftsmanship to tabletop gaming—writing open-source JavaScript modules, automation scripts, and custom tools for Foundry VTT.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed mb-8">
              It’s our sandbox for keeping skills sharp, exploring real-time interfaces, and having a little fun along the way.
            </p>

            <Link
              href="/foundry"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-orange-500 text-amber-50 font-semibold shadow-md transition-all"
            >
              <span>Visit The Foundry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Image / Visual Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Card className="rounded-2xl shadow-md overflow-hidden bg-amber-50 border-amber-400/40">
              <CardContent className="p-0">
                {/* Option A: Once you have an image in /public, uncomment this and remove the placeholder div below */}
                {/* <Image
            src="/foundry-preview.png"
            alt="Foundry VTT custom modules and tabletop tools"
            width={600}
            height={400}
            className="w-full h-auto object-cover"
          /> */}

                {/* Option B: Clean CSS placeholder that matches your site until you add an image */}
                <div className="aspect-[16/10] bg-gradient-to-br from-slate-800 via-slate-900 to-teal-950 p-6 flex flex-col justify-between relative overflow-hidden">
                  {/* Subtle VTT grid background */}
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #5eead4 1px, transparent 1px), linear-gradient(to bottom, #5eead4 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 text-teal-200 text-xs font-mono">
                      <Terminal className="w-3.5 h-3.5" />
                      module.json
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-400/30">
                      Open Source
                    </span>
                  </div>

                  <div className="relative space-y-2 font-mono text-xs sm:text-sm">
                    <div className="text-amber-300/90">
                      <span className="text-teal-400">const</span> macro = <span className="text-amber-200">&quot;Dave&apos;s Little Details&quot;</span>;
                    </div>
                    <div className="text-slate-300/80">
                      <span className="text-teal-400">await</span> game.syncFromGitHub();
                    </div>
                    <div className="text-emerald-400/90 pt-1">
                      &#10003; Ready for session night
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
