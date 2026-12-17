import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Cpu, Brain, Heart, Bike, TreePine, Cat, PenTool, Computer, Server, Database } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Na mesma ordem das categorias em i18n: Front, Design, Back-end, Dados & Infra, Organização
const categoryIcons = [Computer, PenTool, Server, Database, Brain];

const CardHeader = ({
    icon: Icon,
    title,
    subtitle,
    tone = "primary",
}: {
    icon: typeof Cpu;
    title: string;
    subtitle?: string;
    tone?: "primary" | "secondary";
}) => (
    <div className="flex items-center gap-3 mb-3">
        <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tone === "secondary" ? "bg-secondary/20 text-secondary" : "bg-primary/10 text-primary"}`}
        >
            <Icon className="w-5 h-5" />
        </span>
        <div>
            <h3 className="font-serif text-xl font-medium text-foreground leading-tight">{title}</h3>
            {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
    </div>
);

const cardHover = { scale: 1.02, y: -4 };

const BentoGrid = () => {
    const { t } = useLanguage();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeCategory, setActiveCategory] = useState(0);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };


    const ActiveIcon = categoryIcons[activeCategory] ?? PenTool;

    return (
        <section id="skills" className="py-16 md:py-32" ref={ref}>
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
                >
                    <motion.div
                        variants={itemVariants}
                        whileHover={cardHover}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bento-card md:col-span-2 flex flex-col md:flex-row items-start gap-4 md:gap-5"
                    >
                        <div className="flex flex-row md:flex-col gap-2 flex-shrink-0">
                            {[
                                { Icon: Bike, tone: "bg-secondary/20 text-secondary" },
                                { Icon: TreePine, tone: "bg-primary/10 text-primary" },
                                { Icon: Cat, tone: "bg-secondary/20 text-secondary" },
                            ].map(({ Icon, tone }, i) => (
                                <span key={i} className={`w-10 h-10 rounded-xl flex items-center justify-center ${tone}`}>
                                    <Icon className="w-5 h-5" />
                                </span>
                            ))}
                        </div>
                        <div>
                            <h3 className="font-serif text-xl font-medium text-foreground leading-tight mb-3">{t.bento.active.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{t.bento.active.description}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        whileHover={cardHover}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bento-card"
                    >
                        <CardHeader icon={Heart} title={t.bento.soft.title} tone="secondary" />
                        <p className="text-sm text-muted-foreground leading-relaxed">{t.bento.soft.description}</p>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bento-card md:col-span-2"
                    >
                        <CardHeader icon={Cpu} title={t.bento.tech.title} subtitle={t.bento.tech.subtitle} />

                        {/* Tabs de categorias */}
                        <div className="flex flex-wrap gap-2 mb-4 border-b border-border pb-3">
                            {t.bento.tech.categories.map((cat, idx) => {
                                const Icon = categoryIcons[idx] ?? PenTool;
                                const isActive = idx === activeCategory;
                                return (
                                    <button
                                        key={cat.name}
                                        onClick={() => setActiveCategory(idx)}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isActive
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "bg-muted text-muted-foreground hover:bg-muted/70"
                                            }`}
                                    >
                                        <Icon className="w-3.5 h-3.5" />
                                        {cat.name}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Descrição da categoria */}
                        <p className="text-sm text-muted-foreground italic mb-3 flex items-start gap-2">
                            <ActiveIcon className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                            <span>{t.bento.tech.categories[activeCategory].description}</span>
                        </p>

                        {/* Chips com Popover */}
                        <div className="flex flex-wrap gap-2">
                            {t.bento.tech.categories[activeCategory].skills.map((skill, index) => (
                                <Popover key={skill.name}>
                                    <PopoverTrigger asChild>
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            whileHover={{ scale: 1.08 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ delay: index * 0.04 }}
                                            className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                                        >
                                            {skill.name}
                                        </motion.button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-72 text-sm leading-relaxed" side="top">
                                        <div className="font-serif font-medium text-foreground mb-1">
                                            {skill.name}
                                        </div>
                                        <p className="text-muted-foreground">{skill.explanation}</p>
                                    </PopoverContent>
                                </Popover>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        whileHover={cardHover}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bento-card"
                    >
                        <CardHeader icon={Brain} title={t.bento.ai.title} />
                        <p className="text-sm text-muted-foreground leading-relaxed">{t.bento.ai.description}</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default BentoGrid;
