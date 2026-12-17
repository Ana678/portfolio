import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/i18n/translations";
import { Moon, Sun, Menu, X, Download, ChevronDown, FileText, BookOpen } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import GrowingVine from "./decorative/GrowingVine";
import { generateCompactPDF } from "@/lib/generateCompactPDF";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const BookStack = () => (
    <svg width="32" height="28" viewBox="0 0 32 28" fill="none" className="flex-shrink-0">
        <rect x="2" y="20" width="28" height="6" rx="1" fill="#CC998D" />
        <rect x="2" y="20" width="3" height="6" rx="0.5" fill="#B8887D" />
        <rect x="4" y="13" width="24" height="6" rx="1" fill="#6B8E77" />
        <rect x="4" y="13" width="3" height="6" rx="0.5" fill="#5A7A66" />
        <g transform="rotate(-5 16 8)">
            <rect x="5" y="5" width="22" height="6" rx="1" fill="#E8D5C0" />
            <rect x="5" y="5" width="3" height="6" rx="0.5" fill="#D4C0A8" />
        </g>
        <rect x="22" y="3" width="2" height="5" fill="#CC998D" rx="0.5" />
    </svg>
);

// Portfólio completo: PDF pronto em public/pdf, gerado por `npm run build:portfolio-pdf`.
const PORTFOLIO_PDF: Record<Language, string> = {
    pt: "pdf/Ana_Carolina_Portfolio.pdf",
    en: "pdf/Ana_Carolina_Portfolio_EN.pdf",
};

const Header = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isDark, setIsDark] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // Largura real do botão de download (offsetWidth ignora o scale do hover/tap)
    const downloadBtnRef = useRef<HTMLButtonElement>(null);
    const [downloadBtnWidth, setDownloadBtnWidth] = useState(0);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const shouldBeDark = savedTheme === 'dark';
        setIsDark(shouldBeDark);
        document.documentElement.classList.toggle('dark', shouldBeDark);
    }, []);

    const toggleDarkMode = () => {
        const newIsDark = !isDark;
        setIsDark(newIsDark);
        document.documentElement.classList.toggle('dark', newIsDark);
        localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
    };

    const languages: { code: Language; label: string }[] = [
        { code: "pt", label: "PT" },
        { code: "en", label: "EN" },
    ];

    const itemClass =
        "cursor-pointer rounded-xl px-3 py-2 text-sm text-foreground focus:bg-primary/10 focus:text-foreground";
    const menuClass = "min-w-[11rem] rounded-2xl border-border bg-card p-1.5 shadow-lg";
    // Só fade + leve descida, sem o zoom padrão
    const menuMotion = { "--tw-enter-scale": 1, "--tw-exit-scale": 1, "--tw-enter-translate-y": "-4px" } as CSSProperties;

    const downloadItems = (
        <>
            <DropdownMenuItem onSelect={() => generateCompactPDF(language)} className={itemClass}>
                <FileText className="w-4 h-4 mr-2" />
                {t.nav.downloadCompact}
            </DropdownMenuItem>
            <DropdownMenuItem asChild className={itemClass}>
                <a href={PORTFOLIO_PDF[language]} download>
                    <BookOpen className="w-4 h-4 mr-2" />
                    {t.nav.downloadFull}
                </a>
            </DropdownMenuItem>
        </>
    );

    const navLinks = [
        { href: "#about", label: t.nav.about },
        { href: "#skills", label: t.nav.skills },
        { href: "#portfolio", label: t.nav.portfolio },
        { href: "#contact", label: t.nav.contact },
    ];

    return (
        <>
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
            >
                <div className="container mx-auto px-4 md:px-6 py-3 md:py-4">
                    <div className="flex items-center justify-between">
                        <motion.a
                            href="#"
                            className="flex items-center gap-2 md:gap-3 font-serif text-lg md:text-2xl font-medium text-foreground"
                        >
                            <GrowingVine />
                            <span className="hidden sm:inline">Ana Carolina</span>
                            <span className="sm:hidden">Ana</span>
                        </motion.a>

                        {/* Desktop nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault()
                                        document
                                            .getElementById(link.href.substring(1))
                                            ?.scrollIntoView({ behavior: "smooth" })
                                    }}
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                    {link.label}
                                </a>
                            ))}
                            <motion.div whileHover={{ rotate: -3, scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
                                <BookStack />
                            </motion.div>
                        </nav>

                        <div className="flex items-center gap-1 md:gap-2">
                            <DropdownMenu
                                modal={false}
                                onOpenChange={(open) => open && setDownloadBtnWidth(downloadBtnRef.current?.offsetWidth ?? 0)}
                            >
                                <DropdownMenuTrigger asChild>
                                    <motion.button
                                        ref={downloadBtnRef}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="hidden sm:inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow"
                                        aria-label={t.nav.downloadPortfolio}
                                    >
                                        <Download className="w-4 h-4" />
                                        <span className="hidden md:inline">{t.nav.downloadPortfolio}</span>
                                        <span className="md:hidden">PDF</span>
                                        <ChevronDown className="w-3.5 h-3.5" />
                                    </motion.button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" sideOffset={8} className={menuClass}
                                    style={{ ...menuMotion, width: Math.max(downloadBtnWidth, 176) }}
                                >{downloadItems}</DropdownMenuContent>
                            </DropdownMenu>

                            <DropdownMenu modal={false}>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        className="sm:hidden p-2 rounded-full bg-primary text-primary-foreground"
                                        aria-label={t.nav.downloadPortfolio}
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" sideOffset={8} className={menuClass}
                                    style={menuMotion}
                                >{downloadItems}</DropdownMenuContent>
                            </DropdownMenu>
                            <div className=" min-h-1 h-6 w-[2px] bg-muted-foreground/20" />
                            <button
                                onClick={toggleDarkMode}
                                className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                                aria-label="Toggle dark mode"
                            >
                                {isDark ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
                            </button>

                            <div className="hidden sm:flex items-center gap-1">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => setLanguage(lang.code)}
                                        className={`px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm font-medium rounded-full transition-all duration-300 ${language === lang.code
                                            ? "bg-primary text-primary-foreground"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                            }`}
                                    >
                                        {lang.label}
                                    </button>
                                ))}
                            </div>

                            {/* Mobile menu button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                                aria-label="Menu"
                            >
                                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                <AnimatePresence initial={false}>
                    {mobileMenuOpen && (
                        <motion.nav
                            key="mobile-menu"
                            className="md:hidden overflow-hidden border-t border-border/50"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                        >
                            <div className="container mx-auto px-4 pt-2 pb-4 flex flex-col gap-1">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}

                                        onClick={(e) => {
                                            e.preventDefault()
                                            document
                                                .getElementById(link.href.substring(1))
                                                ?.scrollIntoView({ behavior: "smooth" })
                                            setMobileMenuOpen(false)
                                        }}
                                        className="text-base font-medium text-foreground py-2 px-3 rounded-xl hover:bg-muted transition-colors"
                                        initial={{ opacity: 0, y: -6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.05 + i * 0.04 }}
                                    >
                                        {link.label}
                                    </motion.a>
                                ))}

                                <div className="flex items-center gap-2 pt-3 mt-1 border-t border-border/50 sm:hidden">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => { setLanguage(lang.code); setMobileMenuOpen(false); }}
                                            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${language === lang.code
                                                ? "bg-primary text-primary-foreground"
                                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                                }`}
                                        >
                                            {lang.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </motion.header>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="fixed inset-0 bg-foreground/10 z-40 md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
