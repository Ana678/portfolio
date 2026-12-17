import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface HeroModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const introTexts = {
    pt: {
        greeting: "Olá! Sou Ana Carolina.",
        bio: "Sou desenvolvedora full stack e acredito na tecnologia como forma de transformação social. Hoje atuo no IMD/UFRN modernizando sistemas da Inova e sou responsável, de ponta a ponta, por produtos em produção para clientes reais. Trago comigo anos de experiência em produto e UX/UI, que me ajudam a construir software que as pessoas realmente conseguem usar.",
        cta: "Vamos criar algo significativo juntos?",
        close: "Fechar",
    },
    en: {
        greeting: "Hello! I'm Ana Carolina.",
        bio: "I am a full stack developer who believes in technology as a means for social transformation. I currently work at IMD/UFRN modernizing Inova's systems, and I own production products for real clients end to end. I bring years of product and UX/UI experience, which helps me build software people can actually use.",
        cta: "Let’s create something meaningful together?",
        close: "Close",
    },
};

const Sprig = () => (
    <svg width="72" height="14" viewBox="0 0 72 14" fill="none" aria-hidden="true" className="mx-auto">
        <path d="M4 7 H68" stroke="hsl(var(--border))" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 7 q-5 -6 -11 -4 q4 5 11 4 Z" fill="#689276" />
        <path d="M42 7 q5 6 11 4 q-4 -5 -11 -4 Z" fill="#689276" />
        <circle cx="36" cy="7" r="3" fill="#CC998D" />
    </svg>
);

const HeroModal = ({ isOpen, onClose }: HeroModalProps) => {
    const { language } = useLanguage();
    const content = introTexts[language];

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onClose]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="hero-modal"
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-background/60 backdrop-blur-md px-5 pt-20 pb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onClose}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="hero-modal-title"
                        className="paper-grain-local relative my-auto w-full max-w-lg rounded-3xl border border-border bg-card px-6 pb-8 pt-20 md:px-10 md:pt-24 shadow-xl text-center"
                        initial={{ y: 24, opacity: 0, scale: 0.97 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: 24, opacity: 0, scale: 0.97 }}
                        transition={{ type: "spring", damping: 26, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                            aria-label={content.close}
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* posição fica num wrapper comum: o framer sobrescreve o transform do elemento animado */}
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                            <motion.div
                                className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-background shadow-xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/30"
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.1, type: "spring", damping: 18 }}
                            >
                                <img src="assets/img/perfil.png" alt="" className="w-full h-full object-cover" />
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h3
                                id="hero-modal-title"
                                className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-3"
                            >
                                {content.greeting}
                            </h3>
                            <Sprig />
                        </motion.div>

                        <motion.p
                            className="mt-5 mb-8 text-base md:text-lg text-muted-foreground leading-relaxed"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            {content.bio}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.45 }}
                        >
                            <a
                                href="#contact"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onClose();
                                    // espera o modal liberar a rolagem da página antes de descer
                                    window.setTimeout(() => {
                                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                                    }, 50);
                                }}
                                className="btn-primary inline-flex items-center gap-2 text-sm md:text-base"
                            >
                                {content.cta}
                                <ArrowRight className="w-4 h-4 flex-shrink-0" />
                            </a>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
};

export default HeroModal;
