import { CAT, CAT_VIEWBOX } from "@/lib/catArt";

interface PerchedCatProps {
    className?: string;
}

/**
 * Gatinho sentado (visto de costas) balançando o rabo.
 * Posicione com `className`: a base do corpo fica a 50% da altura do SVG.
 * As animações ficam em index.css (.cat-tail-*, .cat-ear-*) e respeitam prefers-reduced-motion.
 */
const PerchedCat = ({ className = "" }: PerchedCatProps) => (
    <svg
        viewBox={CAT_VIEWBOX}
        className={`perched-cat pointer-events-none select-none overflow-visible ${className}`}
        aria-hidden="true"
    >
        <g className="cat-tail-base" style={{ transformOrigin: CAT.tailBase.pivot }}>
            <path
                d={CAT.tailBase.d}
                fill="none"
                className="stroke-foreground"
                strokeWidth={CAT.tailWidth}
                strokeLinecap="round"
            />
            <g className="cat-tail-tip" style={{ transformOrigin: CAT.tailTip.pivot }}>
                <path
                    d={CAT.tailTip.d}
                    fill="none"
                    className="stroke-foreground"
                    strokeWidth={CAT.tailWidth}
                    strokeLinecap="round"
                />
            </g>
        </g>
        <path d={CAT.body} className="fill-foreground" />
        {CAT.ears.map((d, i) => (
            <g key={d} className={i === 0 ? "cat-ear-left" : "cat-ear-right"} style={{ transformOrigin: i === 0 ? "40px 14px" : "60px 14px" }}>
                <path d={d} className="fill-foreground" />
                <path d={CAT.innerEars[i]} className="fill-secondary" />
            </g>
        ))}
        <circle cx={CAT.head.cx} cy={CAT.head.cy} r={CAT.head.r} className="fill-foreground" />
        <path d={CAT.collar} className="fill-primary" />
    </svg>
);

export default PerchedCat;
