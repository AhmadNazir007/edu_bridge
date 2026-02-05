"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search, Rocket, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { usePerspective } from "@/context/perspective-context";

export default function LandingPage() {
  const { setPerspective } = usePerspective();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center gap-6 py-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div className="h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
          <div className="h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[80px]" />
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Bridge the Gap to <br /> Your Global Future
        </motion.h1>

        <motion.p
          className="text-xl text-muted-foreground max-w-[700px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Connect with world-class consultants for visas, admissions, and study abroad programs.
          Expert guidance tailored to your dreams.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button size="lg" className="rounded-full px-8 text-lg font-semibold group" asChild>
            <Link href="/student/search" onClick={() => setPerspective("student")}>
              Find a Consultant
              <Search className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 text-lg font-semibold border-2" asChild>
            <Link href="/consultant/apply" onClick={() => setPerspective("consultant")}>
              Apply as Consultant
              <Rocket className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {[
          {
            title: "Verified Experts",
            desc: "Every consultant on edu_bridge is manually vetted for expertise and reliability.",
            icon: ShieldCheck,
            color: "text-blue-500"
          },
          {
            title: "Instant Booking",
            desc: "Schedule sessions and pay securely in seconds directly through our platform.",
            icon: Zap,
            color: "text-amber-500"
          },
          {
            title: "Holistic Support",
            desc: "From visa paperwork to university essays, we cover every step of your journey.",
            icon: Rocket,
            color: "text-primary"
          }
        ].map((feature, idx) => (
          <motion.div
            key={feature.title}
            className="p-8 rounded-2xl border bg-card hover:shadow-xl transition-all duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + idx * 0.1 }}
          >
            <div className={`p-3 rounded-xl bg-muted w-fit mb-6 transition-colors group-hover:bg-primary/10`}>
              <feature.icon className={`h-8 w-8 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 rounded-3xl p-12 text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Active Consultants", value: "500+" },
            { label: "Students Helped", value: "10k+" },
            { label: "Visa Success Rate", value: "98%" },
            { label: "Countries Covered", value: "45+" }
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-4xl font-bold text-primary">{stat.value}</span>
              <span className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
