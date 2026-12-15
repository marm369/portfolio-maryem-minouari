'use client';
import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();
  const { theme } = useTheme();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      title={language === "en" ? "Traduire en français" : "Translate to English"}
      aria-label={language === "en" ? "Switch language to French" : "Switch language to English"}
      className={`relative flex items-center justify-center gap-1.5 px-3 h-12 transition-all duration-500 rounded-2xl
        hover:rounded-[14px] hover:scale-105 ${
          theme === "light"
            ? "bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 hover:shadow-[0_0_15px_#3b82f633]"
            : "bg-gradient-to-br from-slate-800 to-indigo-950 text-blue-300 hover:shadow-[0_0_15px_#3b82f633]"
        }`}
    >
      <Languages className="w-4 h-4 transition-transform duration-300" />
      <span className="text-xs font-bold tracking-wider uppercase">
        {language === "en" ? "FR" : "EN"}
      </span>
      <div
        className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 pointer-events-none ${
          theme === "light"
            ? "border-blue-200/50 hover:border-blue-300/70"
            : "border-blue-400/20 hover:border-blue-400/40"
        }`}
      />
    </button>
  );
};

export default LanguageSwitcher;
