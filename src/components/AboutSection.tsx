import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Briefcase, TrendingUp, CheckCircle2 } from "lucide-react";
import type { Translations } from "@/i18n/types";

type TimelineItem = Translations["about"]["timeline"][number];

const isCurrent = (item: TimelineItem) => /Atual|Present/.test(item.year);

const GroupHeading = ({ icon: Icon, label, tone }: { icon: typeof Briefcase; label: string; tone: "primary" | "secondary" }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-8"
    >
        <span
            className={`w-10 h-10 rounded-full flex items-center justify-center ${tone === "secondary" ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}
        >
            <Icon className="w-5 h-5" />
        </span>
        <h3 className="font-serif text-2xl md:text-3xl font-medium text-foreground">{label}</h3>
        <span className="flex-1 h-px bg-border ml-2" />
    </motion.div>
);

const AboutSection = () => {
    const { t } = useLanguage();
    const { timeline } = t.about;

    const work = timeline.filter((item) => item.type === "work").reverse();
    const education = timeline.filter((item) => item.type === "education").reverse();

    return (
        <section id="about" className="py-24 md:py-32 relative">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-medium mb-4 text-foreground">
                        {t.about.title}
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">{t.about.intro}</p>
                </motion.div>

                <div>
                    <GroupHeading icon={Briefcase} label={t.about.workTitle} tone="secondary" />

                    <div className="relative">
                        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border" />

                        {work.map((item, index) => {
                            const current = isCurrent(item);
                            return (
                                <motion.div
                                    key={`${item.title}-${item.year}`}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ duration: 0.6, delay: index * 0.05 }}
                                    className="relative pl-10 mb-10 last:mb-0"
                                >
                                    <div
                                        className={`absolute left-0 top-7 timeline-dot z-10 ${current ? "bg-secondary" : ""}`}
                                    />

                                    <div className="relative glass-card rounded-2xl p-6 md:p-7 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                {current && (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-medium text-secondary">
                                                        <span className="relative flex h-2 w-2">
                                                            <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-60 motion-safe:animate-ping" />
                                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
                                                        </span>
                                                        {item.year}
                                                    </span>
                                                )}
                                                {!current && <span className="text-sm font-medium text-primary">{item.year}</span>}
                                            </div>
                                            <h4 className="font-serif text-xl font-medium mt-2 mb-1 text-foreground leading-snug">{item.title}</h4>
                                            <p className="text-sm text-secondary font-medium">{item.institution}</p>

                                            {item.stack && item.stack.length > 0 && (
                                                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                                                    {item.stack.map((tech) => (
                                                        <li
                                                            key={tech}
                                                            className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted-foreground"
                                                        >
                                                            {tech}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>

                                        <div className="mt-5 lg:mt-0">
                                            {item.impact && (
                                                <p className="flex items-center gap-2 text-sm font-semibold text-primary mb-2">
                                                    <TrendingUp className="w-4 h-4 flex-shrink-0" />
                                                    {item.impact}
                                                </p>
                                            )}
                                            <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>

                                            {item.highlights && item.highlights.length > 0 && (
                                                <ul className="mt-4 space-y-2">
                                                    {item.highlights.map((highlight) => {
                                                        // "Projeto: detalhe" → nome do projeto em negrito
                                                        const match = highlight.match(/^([^:]{2,30}):\s(.+)$/);
                                                        return (
                                                            <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                                                <span>
                                                                    {match ? (
                                                                        <>
                                                                            <strong className="font-semibold text-foreground">{match[1]}</strong>: {match[2]}
                                                                        </>
                                                                    ) : (
                                                                        highlight
                                                                    )}
                                                                </span>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-20">
                        <GroupHeading icon={GraduationCap} label={t.about.educationTitle} tone="primary" />

                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {education.map((item, index) => {
                                const inProgress = isCurrent(item);
                                return (
                                    <motion.div
                                        key={`${item.title}-${item.year}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-60px" }}
                                        transition={{ duration: 0.6, delay: index * 0.1 }}
                                        className={`glass-card rounded-2xl p-5 flex flex-col ${inProgress ? "border border-primary/60 bg-primary/5" : ""}`}
                                    >
                                        <span className="text-xs font-medium text-primary">{item.year}</span>
                                        <h4 className="font-serif text-lg font-medium mt-1 text-foreground leading-snug">
                                            {item.title}
                                        </h4>
                                        <p className="text-sm text-secondary font-medium mt-1 mb-2">{item.institution}</p>
                                        <p className="text-muted-foreground text-sm">{item.description}</p>

                                        {inProgress && (
                                            <div className="mt-auto pt-4">
                                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: "70%" }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                                                    />
                                                </div>
                                                <p className="text-xs text-muted-foreground mt-1">70% · {t.about.inProgress}</p>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
