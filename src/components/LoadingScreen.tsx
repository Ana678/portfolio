import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const SCENE_MS = 2600;
const FADE_S = 0.35;

const TERRACOTTA = "#CC998D";
const TERRACOTTA_DARK = "#B98276";
const SAGE = "#689276";
const COFFEE = "#E4B4A8";

const CUP_INNER = "M76.5 106 H103.5 V118 Q103.5 127.5 94 127.5 H86 Q76.5 127.5 76.5 118 Z";

const sceneCss = `
.ls-scene * { transform-box: view-box; }
.ls-coffee { animation: ls-fill ${SCENE_MS}ms ease-out both; }
.ls-wave { animation: ls-wave .8s linear infinite; }
.ls-steam path { animation: ls-steam ${SCENE_MS}ms ease-out both; }
.ls-steam path:nth-child(2) { animation-delay: 120ms; }
.ls-steam path:nth-child(3) { animation-delay: 240ms; }

@keyframes ls-fill {
  0%, 8%   { transform: translateY(22px); }
  70%,100% { transform: translateY(0); }
}
@keyframes ls-wave {
  from { transform: translateX(0); }
  to   { transform: translateX(-20px); }
}
@keyframes ls-steam {
  0%, 60%  { opacity: 0; transform: translateY(6px); stroke-dashoffset: 24; }
  80%      { opacity: .75; }
  100%     { opacity: .45; transform: translateY(-3px); stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ls-scene * { animation: none !important; }
}
`;

const LoadingScreen = () => {
    const { language } = useLanguage();
    const reduceMotion = useReducedMotion();
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!visible) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 700 : SCENE_MS);
        const skip = () => setVisible(false);
        window.addEventListener("keydown", skip);

        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("keydown", skip);
            document.body.style.overflow = previousOverflow;
        };
    }, [visible, reduceMotion]);

    const label = language === "pt" ? "passando um café…" : "brewing some coffee…";

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="loader"
                    role="status"
                    aria-label={label}
                    onClick={() => setVisible(false)}
                    className="paper-grain fixed inset-0 z-[200] isolate flex flex-col items-center justify-center bg-background"
                    exit={{ opacity: 0 }}
                    transition={{ duration: FADE_S, ease: "easeOut" }}
                >
                    <style>{sceneCss}</style>

                    <svg
                        viewBox="62 78 60 60"
                        className="ls-scene w-[72px] md:w-[88px] h-auto overflow-visible"
                        aria-hidden="true"
                    >
                        <defs>
                            <clipPath id="ls-cup-inner">
                                <path d={CUP_INNER} />
                            </clipPath>
                        </defs>

                        <g>
                            {/* Vapor */}
                            <g className="ls-steam" stroke={SAGE} strokeWidth="2" strokeLinecap="round" fill="none" strokeDasharray="24">
                                <path d="M84 100 q-3 -4 0 -8 q3 -4 0 -8" />
                                <path d="M90 100 q-3 -4 0 -8 q3 -4 0 -8" />
                                <path d="M96 100 q-3 -4 0 -8 q3 -4 0 -8" />
                            </g>

                            {/* Pires */}
                            <ellipse cx="91" cy="132" rx="25" ry="3.5" fill={TERRACOTTA_DARK} />

                            {/* Asa */}
                            <path
                                d="M106 109 Q115 109 115 116 Q115 123 106 123"
                                stroke={TERRACOTTA}
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                            />

                            {/* Café subindo */}
                            <g clipPath="url(#ls-cup-inner)">
                                <g className="ls-coffee">
                                    <path
                                        className="ls-wave"
                                        d="M60 108 q5 -2 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V140 H60 Z"
                                        fill={COFFEE}
                                    />
                                </g>
                            </g>

                            {/* Borda da xícara */}
                            <path
                                d="M74 104 H106 V118 Q106 130 94 130 H86 Q74 130 74 118 Z"
                                fill="none"
                                stroke={TERRACOTTA}
                                strokeWidth="3"
                                strokeLinejoin="round"
                            />
                        </g>
                    </svg>

                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
