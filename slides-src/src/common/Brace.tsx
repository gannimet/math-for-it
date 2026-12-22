import { LaTeX, Theme, useTransformContext, vec } from 'mafs';

interface BaseProps {
    tex?: string;
    width?: number; // Ausladung der Klammer in Pixeln
    strokeWidth?: number; // Strichstärke in Pixeln
    labelOffset?: number; // Mafs-Einheiten
    color?: string;
    fontSize?: number;
}

interface VerticalProps extends BaseProps {
    x: number;
    y1: number;
    y2: number;
    side?: 'left' | 'right'; // Richtung der Spitze, Standard: "right"
    y?: never;
    x1?: never;
    x2?: never;
}

interface HorizontalProps extends BaseProps {
    y: number;
    x1: number;
    x2: number;
    side?: 'top' | 'bottom'; // Richtung der Spitze, Standard: "bottom"
    x?: never;
    y1?: never;
    y2?: never;
}

export type BraceProps = VerticalProps | HorizontalProps;

export function Brace(props: BraceProps) {
    const {
        tex,
        width = 16,
        strokeWidth = 2,
        labelOffset = 0.6,
        color = Theme.foreground,
        fontSize = 0.7,
    } = props;

    const { viewTransform, userTransform } = useTransformContext();
    const toPx = vec.matrixMult(viewTransform, userTransform);

    const horizontal = props.x1 !== undefined;
    let p1: vec.Vector2;
    let p2: vec.Vector2;
    let labelAt: vec.Vector2;
    let dir: 1 | -1; // Richtung der Spitze in Pixeln (y zeigt nach unten)

    if (props.x1 !== undefined) {
        const { x1, x2, y, side = 'bottom' } = props;
        p1 = [x1, y];
        p2 = [x2, y];
        dir = side === 'bottom' ? 1 : -1;
        labelAt = [(x1 + x2) / 2, y - dir * labelOffset];
    } else {
        const { x, y1, y2, side = 'right' } = props;
        p1 = [x, y1];
        p2 = [x, y2];
        dir = side === 'right' ? 1 : -1;
        labelAt = [x + dir * labelOffset, (y1 + y2) / 2];
    }

    const a = vec.transform(p1, toPx);
    const b = vec.transform(p2, toPx);

    // "along" = entlang der Klammer, "base" = quer dazu
    const along = horizontal ? 0 : 1;
    const base = a[1 - along];

    // Um die halbe Strichstärke einrücken, damit die Außenkanten exakt sitzen
    const start = Math.min(a[along], b[along]) + strokeWidth / 2;
    const end = Math.max(a[along], b[along]) - strokeWidth / 2;
    const mid = (start + end) / 2;

    const spine = base + (dir * width) / 2;
    const tip = base + dir * width;
    const r = Math.max(0, Math.min(width / 2, (end - start) / 4));

    const pt = (across: number, pos: number) =>
        horizontal ? `${pos} ${across}` : `${across} ${pos}`;

    const d = [
        `M ${pt(base, start)}`,
        `Q ${pt(spine, start)} ${pt(spine, start + r)}`,
        `L ${pt(spine, mid - r)}`,
        `Q ${pt(spine, mid)} ${pt(tip, mid)}`,
        `Q ${pt(spine, mid)} ${pt(spine, mid + r)}`,
        `L ${pt(spine, end - r)}`,
        `Q ${pt(spine, end)} ${pt(base, end)}`,
    ].join(' ');

    return (
        <>
            <path
                d={d}
                fill="none"
                style={{ stroke: color }}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {tex && (
                <g style={{ fontSize: `${fontSize}em` }}>
                    <LaTeX at={labelAt} tex={tex} color={color} />
                </g>
            )}
        </>
    );
}
