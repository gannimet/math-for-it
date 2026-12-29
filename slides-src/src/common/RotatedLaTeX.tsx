import { LaTeX, useTransformContext, vec } from 'mafs';

export default function RotatedLaTeX({
    at,
    tex,
    angle,
    color,
}: {
    at: vec.Vector2;
    tex: string;
    angle: number;
    color?: string;
}) {
    const { viewTransform, userTransform } = useTransformContext();
    const [px, py] = vec.transform(at, vec.matrixMult(viewTransform, userTransform));
    const grad = (-angle * 180) / Math.PI;

    return (
        <g transform={`rotate(${grad} ${px} ${py})`}>
            <LaTeX at={at} tex={tex} color={color} />
        </g>
    );
}
