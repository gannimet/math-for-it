import { Slide } from '@revealjs/react';
import { Coordinates, LaTeX, Mafs, Theme, useMovablePoint, vec, Vector } from 'mafs';
import { LATEX_MACROS } from '../latex.macros';

export default function VectorsIntro() {
    const p1 = useMovablePoint([5, 2]);
    const p2 = useMovablePoint([3, 5]);

    return (
        <Slide>
            <h2>Vektoren</h2>

            <div className="r-stretch">
                <Mafs height={700} viewBox={{ x: [-14, 14], y: [-6, 6] }} pan={false} zoom={false}>
                    <Coordinates.Cartesian
                        xAxis={{ labels: (v) => (v % 2 == 0 ? v : '') }}
                        yAxis={{ labels: (v) => (v % 2 == 0 ? v : '') }}
                    />

                    <g style={{ fontSize: '0.7em' }}>
                        <Vector tip={p1.point} tail={[0, 0]} color={Theme.green} />
                        <LaTeX
                            at={[-11, 4.5]}
                            tex={String.raw`
                        \vv{v_1} =
                        \begin{pmatrix}
                        ${p1.point[0].toFixed(1)} \\ ${p1.point[1].toFixed(1)}
                        \end{pmatrix}
                    `}
                            color={Theme.green}
                            katexOptions={{ macros: LATEX_MACROS }}
                        />

                        <g className="fragment">
                            <Vector tip={p2.point} tail={p1.point} color={Theme.yellow} />
                            <Vector
                                tip={vec.add(p1.point, vec.sub(p2.point, p1.point))}
                                tail={[0, 0]}
                                color={Theme.blue}
                            />

                            {p1.element}
                            {p2.element}
                        </g>
                    </g>
                </Mafs>
            </div>
        </Slide>
    );
}
