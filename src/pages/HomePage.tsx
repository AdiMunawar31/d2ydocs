import { Link } from "react-router-dom";
import { ArrowRight, Copy, Zap, Users, CheckCircle } from "lucide-react";

export function HomePage() {
  return (
    <div className="pt-16">
      {/* ── Hero Section ── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden px-6 lg:px-20 py-20">
        {/* Background radial glow */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_70%_30%,_rgba(123,156,255,0.15),_transparent_50%)]" />

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto w-full">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              New Version 2.0 Out Now
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-on-surface font-[Manrope]">
              A library of <span className="text-primary">clean</span>,
              consistent, and <span className="text-secondary">beautiful</span>{" "}
              Tailwind CSS components.
            </h1>

            <p className="text-lg text-on-surface-variant leading-relaxed max-w-xl">
              Build your next high-performance web application with a design
              system that adapts to your brand identity. Copy, paste, and ship
              faster than ever.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/docs/base-components/button"
                className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
              >
                Explore Components
                <ArrowRight size={20} />
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-surface-container-highest text-on-surface rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all border border-outline-variant/10"
              >
                View GitHub
              </a>
            </div>

            <div className="flex items-center gap-6 pt-8 grayscale opacity-60">
              <span className="font-bold text-on-surface-variant text-sm">
                Trusted by teams at:
              </span>
              <div className="flex gap-8 items-center">
                <span className="font-black text-xl tracking-tighter">
                  TECHFLOW
                </span>
                <span className="font-black text-xl tracking-tighter">
                  QUANTUM
                </span>
                <span className="font-black text-xl tracking-tighter">
                  PIXEL
                </span>
              </div>
            </div>
          </div>

          {/* Code Illustration */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full" />
            <div className="relative bg-on-surface rounded-2xl shadow-2xl border border-white/10 overflow-hidden font-mono text-sm leading-relaxed">
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="ml-4 text-xs text-white/40">
                  components/Button.tsx
                </div>
              </div>
              <div className="p-6 text-white/80 overflow-x-auto">
                <pre>
                  <code>
                    <span className="text-primary-fixed">const</span>{" "}
                    <span className="text-tertiary-fixed">Button</span>{" "}
                    {"= ({ children, variant }) => {\n"}
                    {"  "}
                    <span className="text-primary-fixed">return</span>
                    {" (\n"}
                    {"    <"}
                    <span className="text-secondary-fixed-dim">button</span>
                    {"\n"}
                    {"      className={`\n"}
                    {"        px-6 py-2 rounded-lg font-semibold\n"}
                    {"        ${variant === "}
                    <span className="text-emerald-400">'glass'</span>
                    {"\n"}
                    {"          ? "}
                    <span className="text-emerald-400">
                      'backdrop-blur-md bg-white/20'
                    </span>
                    {"\n"}
                    {"          : "}
                    <span className="text-emerald-400">
                      'bg-primary text-white'
                    </span>
                    {"}\n"}
                    {"        transition-all active:scale-95\n"}
                    {"      `}\n"}
                    {"    >\n"}
                    {"      {children}\n"}
                    {"    </"}
                    <span className="text-secondary-fixed-dim">button</span>
                    {">\n"}
                    {"  );\n"}
                    {"};"}
                  </code>
                </pre>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-outline-variant/20 flex items-center gap-4 max-w-xs animate-bounce">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-600">
                <CheckCircle size={24} />
              </div>
              <div>
                <div className="text-sm font-bold">Copy &amp; Paste Ready</div>
                <div className="text-xs text-on-surface-variant">
                  Zero dependencies required.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Multi-style Showcases ── */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight font-[Manrope]">
              One Component. Multiple Identities.
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
              D2YDOCS handles the styling logic so you can focus on building
              features. Switch between modes instantly with built-in theme
              support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Standard Modern */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-8 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-primary">
                Standard Modern
              </div>
              <div className="flex-grow space-y-6">
                <button className="w-full py-3 px-6 bg-primary text-white rounded-lg font-bold shadow-md shadow-primary/20 hover:opacity-90 transition-all">
                  Action Button
                </button>
                <div className="p-5 bg-surface-container-low rounded-xl space-y-3">
                  <div className="text-sm font-bold">Search Filter</div>
                  <input
                    className="w-full bg-white border-none rounded-lg text-sm px-4 py-2.5 focus:ring-2 focus:ring-primary/20 outline-none"
                    placeholder="Filter by tag..."
                    type="text"
                  />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-primary-container text-on-primary-container rounded-full text-xs font-bold">
                    Active
                  </span>
                  <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full text-xs font-medium">
                    Pending
                  </span>
                </div>
              </div>
            </div>

            {/* Neobrutalism */}
            <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] space-y-8 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-widest text-black">
                Neobrutalism
              </div>
              <div className="flex-grow space-y-6">
                <button className="w-full py-3 px-6 bg-tertiary-container text-black border-2 border-black font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                  ACTION BUTTON
                </button>
                <div className="p-5 border-2 border-black space-y-3">
                  <div className="text-sm font-black uppercase">
                    Search Filter
                  </div>
                  <input
                    className="w-full bg-white border-2 border-black rounded-none text-sm px-4 py-2.5 focus:bg-secondary-container/20 outline-none"
                    placeholder="FILTER BY TAG..."
                    type="text"
                  />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-primary border-2 border-black text-white text-xs font-black uppercase">
                    Active
                  </span>
                  <span className="px-3 py-1 bg-white border-2 border-black text-black text-xs font-black uppercase">
                    Pending
                  </span>
                </div>
              </div>
            </div>

            {/* Glassmorphism */}
            <div className="relative p-8 rounded-3xl overflow-hidden space-y-8 flex flex-col min-h-[400px] bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
              <div className="text-xs font-bold uppercase tracking-widest text-white drop-shadow-md">
                Glassmorphism
              </div>
              <div className="flex-grow space-y-6">
                <button className="w-full py-3 px-6 bg-white/20 backdrop-blur-xl text-white border border-white/30 rounded-2xl font-bold hover:bg-white/30 transition-all">
                  Action Button
                </button>
                <div className="p-5 bg-black/10 backdrop-blur-md border border-white/10 rounded-2xl space-y-3">
                  <div className="text-sm font-bold text-white">
                    Search Filter
                  </div>
                  <input
                    className="w-full bg-white/10 border border-white/20 rounded-xl text-sm px-4 py-2.5 text-white placeholder:text-white/60 focus:bg-white/20 outline-none"
                    placeholder="Filter by tag..."
                    type="text"
                  />
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-white/40 backdrop-blur-md text-white rounded-full text-xs font-bold border border-white/20">
                    Active
                  </span>
                  <span className="px-3 py-1 bg-black/20 backdrop-blur-md text-white/80 rounded-full text-xs font-medium border border-white/10">
                    Pending
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Bento Grid ── */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Large Feature */}
            <div className="lg:col-span-8 bg-surface-container p-10 lg:p-16 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent" />
              <div className="relative z-10 max-w-md">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl shadow-primary/20">
                  <Copy size={28} />
                </div>
                <h3 className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight text-on-surface font-[Manrope]">
                  One-click Copy &amp; Paste. Pure Utility.
                </h3>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                  Every component is built using standard Tailwind CSS classes.
                  No complex setup, no npm install fatigue. Just grab the code
                  and go.
                </p>
                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-primary">
                      500+
                    </span>
                    <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Components
                    </span>
                  </div>
                  <div className="w-px bg-outline-variant/30 self-stretch" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-primary">0</span>
                    <span className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Dependencies
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-white/40 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-700" />
            </div>

            {/* Multi-style Architecture */}
            <div className="lg:col-span-4 bg-surface-container-high p-10 rounded-[2.5rem] flex flex-col justify-between border border-outline-variant/10">
              <div className="w-14 h-14 bg-secondary-container text-on-secondary-container rounded-2xl flex items-center justify-center mb-10">
                <span className="material-symbols-outlined text-2xl">
                  architecture
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold mb-4 text-on-surface font-[Manrope]">
                  Multi-style Architecture
                </h3>
                <p className="text-on-surface-variant text-base leading-relaxed">
                  Seamlessly switch between design languages without rewriting a
                  single line of business logic.
                </p>
              </div>
            </div>

            {/* Production Ready */}
            <div className="lg:col-span-4 bg-tertiary-container p-10 rounded-[2.5rem] flex flex-col justify-between border border-black/5">
              <div className="w-14 h-14 bg-white/20 text-on-tertiary-fixed rounded-2xl flex items-center justify-center mb-10">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold mb-4 text-on-tertiary-fixed font-[Manrope]">
                  Production Ready
                </h3>
                <p className="text-on-tertiary-fixed/80 text-base leading-relaxed">
                  Accessible, responsive, and performance-optimized out of the
                  box. Guaranteed 100 Lighthouse score.
                </p>
              </div>
            </div>

            {/* Discord CTA */}
            <div className="lg:col-span-8 bg-on-surface p-10 lg:p-12 rounded-[2.5rem] flex items-center justify-between text-white group cursor-pointer overflow-hidden">
              <div className="max-w-md relative z-10">
                <h3 className="text-3xl font-extrabold mb-4 font-[Manrope]">
                  Join our Discord Community
                </h3>
                <p className="text-white/60 mb-6">
                  Connect with 5,000+ developers building with D2YDOCS. Share
                  components, get help, and stay updated.
                </p>
                <button className="bg-white text-on-surface px-6 py-3 rounded-xl font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Join Now
                  <Users size={18} />
                </button>
              </div>
              <div className="hidden md:block opacity-20 group-hover:opacity-40 transition-opacity rotate-12 scale-150">
                <Users size={160} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA Section ── */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl lg:text-6xl font-extrabold mb-8 tracking-tighter font-[Manrope]">
            Ready to build something{" "}
            <span className="text-primary italic">extraordinary</span>?
          </h2>
          <p className="text-xl text-on-surface-variant mb-12 leading-relaxed">
            Stop reinventing the wheel. Use our proven, high-conversion
            components and focus on what makes your product unique.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/docs/base-components/button"
              className="w-full sm:w-auto px-10 py-5 bg-primary text-on-primary rounded-2xl font-black text-xl shadow-2xl shadow-primary/30 hover:-translate-y-1 active:translate-y-0 transition-all"
            >
              Get Started for Free
            </Link>
            <Link
              to="/docs/base-components/button"
              className="text-on-surface font-bold text-lg hover:text-primary transition-colors flex items-center gap-2"
            >
              Browse the library
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        {/* Decorators */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </section>

      {/* ── Footer ── */}
      <footer className="w-full py-12 px-6 mt-auto flex flex-col md:flex-row justify-between items-center gap-8 bg-white border-t border-outline-variant/10">
        <div className="space-y-4 text-center md:text-left">
          <div className="font-bold text-on-surface text-2xl font-[Manrope]">
            D2YDOCS
          </div>
          <p className="text-xs text-on-surface-variant max-w-xs">
            &copy; 2024 Adaptive Chameleon UI Design System. All rights
            reserved. Built with passion for the modern web.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50">
              Library
            </span>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Components
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Templates
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Changelog
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50">
              Legal
            </span>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Privacy
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              License
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Terms
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50">
              Social
            </span>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              GitHub
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Twitter
            </a>
            <a
              className="text-on-surface-variant hover:text-primary text-xs transition-all"
              href="#"
            >
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
