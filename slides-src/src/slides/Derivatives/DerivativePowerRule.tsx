import { Slide } from '@revealjs/react';
import { Coordinates, LaTeX, Mafs, Polygon, Theme } from 'mafs';
import MathEl from '../../common/MathEl';
import { MafsColors } from '../../consts';
import DerivativePowerRuleMultiple from './DerivativePowerRuleMultiple';

export default function DerivativePowerRule() {
    const SQUARE = { x: -8.5, y: 2, width: 4 };
    const dx = 0.6;
    const polygonOffset = 0.03;

    return (
        <>
            <Slide data-auto-animate>
                <h2>Ableitungsregeln</h2>

                <div className="r-stretch">
                    <Mafs
                        height={700}
                        viewBox={{ x: [-9, 9], y: [-4, 4] }}
                        pan={false}
                        zoom={false}
                    >
                        <g data-id="derivative-rule-coords">
                            <Coordinates.Cartesian xAxis={false} yAxis={false} />
                        </g>

                        <g style={{ fontSize: '0.7em' }}>
                            <LaTeX tex={String.raw`f(x) = x^2`} at={[-7.7, 3.5]} />
                        </g>

                        <g className="fragment">
                            <Polygon
                                points={[
                                    [SQUARE.x, SQUARE.y],
                                    [SQUARE.x + SQUARE.width, SQUARE.y],
                                    [SQUARE.x + SQUARE.width, SQUARE.y - SQUARE.width],
                                    [SQUARE.x, SQUARE.y - SQUARE.width],
                                ]}
                            />

                            <Polygon
                                points={[
                                    [SQUARE.x + SQUARE.width + polygonOffset, SQUARE.y],
                                    [SQUARE.x + SQUARE.width + polygonOffset + dx, SQUARE.y],
                                    [
                                        SQUARE.x + SQUARE.width + polygonOffset + dx,
                                        SQUARE.y - SQUARE.width,
                                    ],
                                    [
                                        SQUARE.x + SQUARE.width + polygonOffset,
                                        SQUARE.y - SQUARE.width,
                                    ],
                                ]}
                                color={Theme.yellow}
                            />

                            <Polygon
                                points={[
                                    [SQUARE.x, SQUARE.y - SQUARE.width - polygonOffset],
                                    [
                                        SQUARE.x + SQUARE.width,
                                        SQUARE.y - SQUARE.width - polygonOffset,
                                    ],
                                    [
                                        SQUARE.x + SQUARE.width,
                                        SQUARE.y - SQUARE.width - dx - polygonOffset,
                                    ],
                                    [SQUARE.x, SQUARE.y - SQUARE.width - dx - polygonOffset],
                                ]}
                                color={Theme.yellow}
                            />

                            <Polygon
                                points={[
                                    [
                                        SQUARE.x + SQUARE.width + polygonOffset,
                                        SQUARE.y - SQUARE.width - polygonOffset,
                                    ],
                                    [
                                        SQUARE.x + SQUARE.width + dx + polygonOffset,
                                        SQUARE.y - SQUARE.width - polygonOffset,
                                    ],
                                    [
                                        SQUARE.x + SQUARE.width + dx + polygonOffset,
                                        SQUARE.y - SQUARE.width - dx - polygonOffset,
                                    ],
                                    [
                                        SQUARE.x + SQUARE.width + polygonOffset,
                                        SQUARE.y - SQUARE.width - dx - polygonOffset,
                                    ],
                                ]}
                                color={Theme.yellow}
                            />

                            <g style={{ fontSize: '0.7em' }}>
                                <LaTeX
                                    tex={String.raw`x`}
                                    at={[SQUARE.x + SQUARE.width / 2, SQUARE.y + 0.4]}
                                />
                                <LaTeX
                                    tex={String.raw`\mathrm{d} x`}
                                    at={[
                                        SQUARE.x + SQUARE.width + polygonOffset + dx / 2,
                                        SQUARE.y + 0.4,
                                    ]}
                                    color={Theme.yellow}
                                />
                                <LaTeX
                                    tex={String.raw`x`}
                                    at={[SQUARE.x - 0.4, SQUARE.y - SQUARE.width / 2]}
                                />
                                <LaTeX
                                    tex={String.raw`\mathrm{d} x`}
                                    at={[
                                        SQUARE.x - 0.5,
                                        SQUARE.y - SQUARE.width - polygonOffset - dx / 2,
                                    ]}
                                    color={Theme.yellow}
                                />

                                <LaTeX
                                    tex={String.raw`x^2`}
                                    at={[SQUARE.x + SQUARE.width / 2, SQUARE.y - SQUARE.width / 2]}
                                />
                            </g>
                        </g>

                        <g className="fragment" style={{ fontSize: '0.7em' }}>
                            <LaTeX
                                tex={String.raw`\textcolor{${MafsColors.yellow}}{\mathrm{d} f(x)} = `}
                                at={[-1, 3]}
                            />
                            <Polygon
                                points={[
                                    [0.3, 4],
                                    [0.3 + 0.35, 4],
                                    [0.3 + 0.35, 4 - 2],
                                    [0.3, 4 - 2],
                                ]}
                                color={Theme.yellow}
                            />
                            <LaTeX tex={String.raw`+`} at={[1.1, 3.04]} />
                            <Polygon
                                points={[
                                    [1.55, 4],
                                    [1.55 + 0.35, 4],
                                    [1.55 + 0.35, 4 - 2],
                                    [1.55, 4 - 2],
                                ]}
                                color={Theme.yellow}
                            />
                            <LaTeX tex={String.raw`+`} at={[2.35, 3.04]} />
                            <Polygon
                                points={[
                                    [2.75, 3 + 0.35 / 2],
                                    [2.75 + 0.35, 3 + 0.35 / 2],
                                    [2.75 + 0.35, 3 - 0.35 / 2],
                                    [2.75, 3 - 0.35 / 2],
                                ]}
                                color={Theme.yellow}
                            />
                        </g>

                        <g className="fragment" style={{ fontSize: '0.7em' }}>
                            <LaTeX
                                tex={String.raw`= \textcolor{${MafsColors.yellow}}{x \, \mathrm{d} x} + \textcolor{${MafsColors.yellow}}{x \, \mathrm{d} x} + \textcolor{${MafsColors.yellow}}{(\mathrm{d} x)^2}`}
                                at={[6.1, 3]}
                            />
                        </g>
                        <g className="fragment" style={{ fontSize: '0.7em' }}>
                            <LaTeX
                                tex={String.raw`= \textcolor{${MafsColors.yellow}}{2x \, \mathrm{d} x} + \textcolor{${MafsColors.yellow}}{(\mathrm{d} x)^2}`}
                                at={[5.35, 1.5]}
                            />
                        </g>

                        <g className="fragment" style={{ fontSize: '0.7em' }}>
                            <LaTeX
                                at={[3, -0.2]}
                                tex={String.raw`
                                \begin{aligned}
                                    &\text{Uns interessiert das Verhältnis „rise over run“,} \\
                                    &\text{wir teilen also durch } \textcolor{${MafsColors.yellow}}{\mathrm{d} x}\text{:}
                                \end{aligned}
                            `}
                            />

                            <LaTeX
                                at={[0.2, -2.5]}
                                tex={String.raw`
                            \dfrac{\mathrm{d} f(x)}{\mathrm{d} x}
                            =
                            2x + \mathrm{d} x
                            =
                            2x
                            `}
                            />
                        </g>
                    </Mafs>
                </div>
            </Slide>

            <DerivativePowerRuleMultiple />

            <Slide data-auto-animate>
                <h2>Ableitungsregeln</h2>

                <div className="r-stretch">
                    <Mafs
                        height={700}
                        viewBox={{ x: [-9, 9], y: [-4, 4] }}
                        pan={false}
                        zoom={false}
                    >
                        <g data-id="derivative-rule-coords">
                            <Coordinates.Cartesian xAxis={false} yAxis={false} />
                        </g>

                        <g style={{ fontSize: '0.7em' }}>
                            <LaTeX
                                at={[0, 2.5]}
                                tex={String.raw`
                                    \begin{aligned}
                                    &\text{Die Regel lässt sich verallgemeinern} \\
                                    &\text{für beliebige Koeffizienten und Exponenten:}
                                    \end{aligned}
                                `}
                            />
                        </g>

                        <LaTeX
                            at={[0, 0]}
                            tex={String.raw`
                                    \dfrac{\mathrm{d} ax^n}{\mathrm{d} x}
                                    =
                                    anx^{n-1}    
                                `}
                        />

                        <g className="fragment" style={{ fontSize: '0.7em' }}>
                            <LaTeX at={[0, -2]} tex={String.raw`\text{(Die „Power-Rule“)}`} />
                        </g>
                    </Mafs>
                </div>
            </Slide>

            <Slide data-auto-animate>
                <h2>Ableitungsregeln</h2>

                <div className="r-stretch">
                    <div className="deriv-example fragment">
                        <MathEl
                            tex={String.raw`
                            f(x) = 5x^4
                            \;\rightarrow\;
                            \dfrac{\mathrm{d} f(x)}{\mathrm{d} x} = 20x^3
                            `}
                        />
                    </div>

                    <div className="deriv-example fragment">
                        <MathEl
                            tex={String.raw`
                            g(x) = 7x
                            \;\rightarrow\;
                            \dfrac{\mathrm{d} g(x)}{\mathrm{d} x} = 7
                            `}
                        />
                    </div>

                    <div className="deriv-example fragment">
                        <MathEl
                            tex={String.raw`
                            h(x) = 3x^{-2}
                            \;\rightarrow\;
                            \dfrac{\mathrm{d} h(x)}{\mathrm{d} x} = -6x^{-3}
                            `}
                        />
                    </div>
                </div>
            </Slide>
        </>
    );
}
