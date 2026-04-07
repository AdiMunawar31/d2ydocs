import { Link } from "react-router-dom";
import { Search, Moon, Terminal, Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { useDocsContext } from "@/app/providers/docs.provider";
import { cn } from "@/lib/cn";

export function DocsHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-white/60 backdrop-blur-xl border-b border-outline-variant/10 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-8">
        <Link
          to="/"
          className="text-xl font-extrabold text-primary font-[Manrope] tracking-tight"
        >
          D2YDOCS
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/docs/base-components/button"
            className="text-on-surface-variant hover:text-primary font-[Manrope] font-semibold tracking-tight text-sm transition-colors"
          >
            Components
          </Link>
          <Link
            to="/docs/layouts/dashboard"
            className="text-on-surface-variant hover:text-primary font-[Manrope] font-semibold tracking-tight text-sm transition-colors"
          >
            Layouts
          </Link>
          <Link
            to="/docs/themes"
            className="text-on-surface-variant hover:text-primary font-[Manrope] font-semibold tracking-tight text-sm transition-colors"
          >
            Themes
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden sm:flex items-center bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/15 cursor-pointer hover:border-outline-variant/30 transition-colors">
          <Search size={14} className="text-outline mr-2" />
          <span className="text-xs text-on-surface-variant font-medium">
            Quick search...
          </span>
          <span className="ml-4 text-[10px] bg-white px-1.5 py-0.5 rounded border border-outline-variant/20 text-outline font-mono">
            ⌘K
          </span>
        </div>

        <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
          <Moon size={18} />
        </button>
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
          <Terminal size={18} />
        </button>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-on-primary px-4 py-2 rounded-lg font-bold text-sm hover:opacity-90 active:scale-[0.98] transition-all hidden sm:flex items-center gap-2"
        >
          <Github size={14} />
          GitHub
        </a>

        {/* Mobile menu toggle */}
        <button
          className="p-2 text-on-surface-variant lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer - simplified */}
      {mobileMenuOpen && (
        <MobileMenu onClose={() => setMobileMenuOpen(false)} />
      )}
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { navigation } = useDocsContext();

  return (
    <div className="fixed inset-0 top-16 bg-surface z-40 overflow-y-auto p-6 lg:hidden">
      <nav className="space-y-6">
        {navigation.map((section) => (
          <div key={section.id}>
            <div className="text-xs font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">
              {section.label}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => (
                <Link
                  key={item.id}
                  to={item.slug}
                  onClick={onClose}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
