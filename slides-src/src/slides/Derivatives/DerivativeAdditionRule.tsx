import { Slide } from '@revealjs/react';
import { Coordinates, LaTeX, Line, Mafs, Plot, Polygon, Text, Theme } from 'mafs';
import { Brace } from '../../common/Brace';
import MathEl from '../../common/MathEl';

export default function DerivativeAdditionRule() {
    const f = (x: number) => (1 / 8) * Math.pow(x + 1, 2) + 0.5;
    const g = (x: number) => 2 * Math.sin((x - 1) / 2);
    const fPlusG = (x: number) => f(x) + g(x);

    const x = 3;
    const dx = 1;
    const funcOffset = 0.08;

    return (
        <>
            <Slide data-auto-animate>
                <h2>Ableitungsregeln</h2>

                <div className="r-stretch">
                    <Mafs
                        height={700}
                        viewBox={{ x: [-1, 17], y: [-2.5, 5.5] }}
                        pan={false}
                        zoom={false}
                    >
                        <g data-id="derivative-rule-coords-2">
                            <Coordinates.Cartesian
                                xAxis={{ lines: false, labels: (ax) => (ax == x ? 'x' : '') }}
                                yAxis={{ lines: false, labels: false }}
                            />

                            <Plot.OfX domain={[-3, 8]} y={f} color={Theme.yellow} />
                            <Plot.OfX domain={[-3, 1 + 2 * Math.PI]} y={g} color={Theme.blue} />
                            <g style={{ fontSize: '0.7em' }}>
                                <LaTeX at={[-1, 1.2]} tex={String.raw`f(x)`} color={Theme.yellow} />
                                <LaTeX at={[1, -1]} tex={String.raw`g(x)`} color={Theme.blue} />
                            </g>

                            <g className="fragment">
                                <Plot.OfX domain={[-3, 8]} y={fPlusG} color={Theme.pink} />

                                <Line.Segment
                                    point1={[x + funcOffset, 0]}
                                    point2={[x + funcOffset, f(x)]}
                                    color={Theme.yellow}
                                    weight={6}
                                />
                                <Line.Segment
                                    point1={[x - funcOffset, 0]}
                                    point2={[x - funcOffset, g(x - funcOffset)]}
                                    color={Theme.blue}
                                    weight={6}
                                />
                                <Line.Segment
                                    point1={[x, 0]}
                                    point2={[x, fPlusG(x)]}
                                    color={Theme.pink}
                                    weight={6}
                                />

                                <g style={{ fontSize: '0.7em' }}>
                                    <LaTeX
                                        at={[0.4, 2.9]}
                                        tex={String.raw`f(x) + g(x)`}
                                        color={Theme.pink}
                                    />
                                </g>
                            </g>

                            <g className="fragment">
                                <Line.Segment
                                    point1={[x + dx, fPlusG(x + dx)]}
                                    point2={[x + dx, 0]}
                                    color={Theme.foreground}
                                    style="dashed"
                                />
                                <Polygon
                                    points={[
                                        [x, f(x)],
                                        [x + dx, f(x)],
                                        [x + dx, f(x + dx)],
                                    ]}
                                    color={Theme.yellow}
                                />
                                <Polygon
                                    points={[
                                        [x, g(x)],
                                        [x + dx, g(x)],
                                        [x + dx, g(x + dx)],
                                    ]}
                                    color={Theme.blue}
                                />
                                <Brace
                                    y={-1}
                                    x1={x}
                                    x2={x + dx}
                                    width={20}
                                    color={Theme.foreground}
                                    strokeWidth={4}
                                    tex={String.raw`\mathrm{d} x`}
                                    labelOffset={0.8}
                                />
                                <Brace
                                    x={x + dx + 0.1}
                                    y1={f(x)}
                                    y2={f(x + dx)}
                                    tex={String.raw`\mathrm{d} f(x)`}
                                    labelOffset={1.2}
                                    width={20}
                                    strokeWidth={4}
                                    color={Theme.yellow}
                                />
                                <Brace
                                    x={x + dx + 0.1}
                                    y1={g(x)}
                                    y2={g(x + dx)}
                                    tex={String.raw`\mathrm{d} g(x)`}
                                    labelOffset={1.1}
                                    width={20}
                                    strokeWidth={4}
                                    color={Theme.blue}
                                />
                            </g>
                            <g className="fragment">
                                <Polygon
                                    points={[
                                        [x, fPlusG(x)],
                                        [x + dx, fPlusG(x)],
                                        [x + dx, fPlusG(x + dx)],
                                    ]}
                                    color={Theme.pink}
                                />
                                <Brace
                                    x={x + dx + 0.1}
                                    y1={fPlusG(x)}
                                    y2={fPlusG(x + dx)}
                                    tex={String.raw`\mathrm{d} f(x) + \mathrm{d} g(x)`}
                                    labelOffset={2.2}
                                    width={20}
                                    strokeWidth={4}
                                    color={Theme.pink}
                                />

                                <Text x={8.7} y={4.9} size={36} attach="e">
                                    ←
                                </Text>
                                <Text x={9.5} y={4.9} size={36} attach="e">
                                    Die Änderungen der
                                </Text>
                                <Text x={9.5} y={4.2} size={36} attach="e">
                                    Funktionswerte addieren sich.
                                </Text>
                            </g>

                            <g className="fragment" style={{ fontSize: '0.7em' }}>
                                <Text x={8.5} y={2.8} size={40} attach="e">
                                    Also gilt:
                                </Text>

                                <LaTeX
                                    at={[12.5, 1.3]}
                                    tex={String.raw`
                                \dfrac{\mathrm{d} (f(x) + g(x))}{\mathrm{d} x}
                                =
                                \dfrac{\mathrm{d} f(x)}{\mathrm{d} x}
                                +
                                \dfrac{\mathrm{d} g(x)}{\mathrm{d} x}
                            `}
                                />

                                <LaTeX at={[12.5, -1]} tex={String.raw`\text{(Die Summenregel)}`} />
                            </g>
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
                                f(x) = 3x^2 + 4x
                                \;\rightarrow\;
                                \dfrac{\mathrm{d} f(x)}{\mathrm{d} x} = 6x + 4
                            `}
                        />
                    </div>

                    <div className="deriv-example fragment">
                        <MathEl
                            tex={String.raw`
                                g(x) = 7x^5 - 2x^3
                                \;\rightarrow\;
                                \dfrac{\mathrm{d} g(x)}{\mathrm{d} x} = 35x^4 - 6x^2
                            `}
                        />
                    </div>
                </div>
            </Slide>
        </>
    );
}
