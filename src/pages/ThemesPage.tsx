import { ThemeSwitcher } from "@/features/themes/components/ThemeSwitcher";
import { themesConfig } from "@/config/themes.config";
import { Palette } from "lucide-react";

export function ThemesPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <span className="px-2.5 py-1 rounded-lg bg-tertiary/8 text-tertiary text-[10px] font-black uppercase tracking-widest">
          Themes
        </span>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface">
          Theme System
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          D2YDOCS supports multiple design languages. Switch themes globally and
          every component adapts automatically.
        </p>
      </div>

      {/* Theme switcher */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">
          Active Theme
        </h2>
        <ThemeSwitcher />
      </section>

      {/* All themes grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">
          Available Themes
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {themesConfig.map((theme) => (
            <div
              key={theme.id}
              className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/10 space-y-4 hover:shadow-lg hover:shadow-primary/5 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Palette className="text-primary" size={22} />
              </div>
              <h3 className="text-lg font-extrabold text-on-surface">
                {theme.name}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {theme.description}
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-bold w-20">Radius:</span>
                  <code className="font-mono bg-surface-container-low px-2 py-0.5 rounded">
                    {theme.tokens.borderRadius}
                  </code>
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-bold w-20">Border:</span>
                  <code className="font-mono bg-surface-container-low px-2 py-0.5 rounded">
                    {theme.tokens.borderWidth}
                  </code>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
