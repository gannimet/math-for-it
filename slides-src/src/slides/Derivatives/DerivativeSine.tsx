import { Slide } from '@revealjs/react';
import { Circle, Coordinates, LaTeX, Line, Mafs, Plot, Point, Polygon, Theme } from 'mafs';
import { useState } from 'react';
import RotatedLaTeX from '../../common/RotatedLaTeX';
import { MafsColors } from '../../consts';

export default function DerivativeSine() {
    const [theta, setTheta] = useState(Math.PI / 3);
    const radius = 1;
    const tangentAngle = -Math.PI / 2 + theta;
    const df = 0.2;
    const dx = df / Math.tan(-tangentAngle);

    return (
        <Slide data-auto-animate>
            <h2>Ableitungsregeln</h2>

            <div className="r-stretch">
                <Mafs height={700} viewBox={{ x: [0, 3], y: [0, 1.2] }} pan={false} zoom={false}>
                    <Coordinates.Cartesian
                        xAxis={{ labels: false, lines: false }}
                        yAxis={{ labels: false, lines: false }}
                    />

                    <g style={{ fontSize: '0.7em' }}>
                        <Circle center={[0, 0]} radius={radius} />
                        <Polygon
                            points={[
                                [0, 0],
                                [Math.cos(theta) * radius, Math.sin(theta) * radius],
                                [Math.cos(theta) * radius, 0],
                            ]}
                            color={Theme.green}
                        />
                        <RotatedLaTeX
                            at={[
                                Math.cos(theta) * radius + 0.14,
                                (Math.sin(theta) * radius) / 2 - 0.05,
                            ]}
                            angle={Math.PI / 2}
                            tex="\sin(\theta)"
                            color={Theme.green}
                        />
                        <LaTeX
                            at={[Math.cos(theta) * radius - 0.22, -0.15]}
                            tex="\cos(\theta)"
                            color={Theme.green}
                        />
                        <LaTeX
                            at={[
                                (Math.cos(theta) * radius) / 2 - 0.05,
                                (Math.sin(theta) * radius) / 2 + 0.1,
                            ]}
                            tex="1"
                            color={Theme.green}
                        />
                        <Point
                            x={Math.cos(theta) * radius}
                            y={Math.sin(theta) * radius}
                            color={Theme.green}
                        />

                        {/* kleiner Winkel */}
                        <Plot.Parametric
                            domain={[0, theta]}
                            xy={(t) => [Math.cos(t) * 0.3, Math.sin(t) * 0.3]}
                            color={Theme.green}
                        />
                        {/* großer Winkel */}
                        <Plot.Parametric
                            domain={[0, theta]}
                            xy={(t) => [Math.cos(t), Math.sin(t)]}
                            color={Theme.green}
                        />
                        <LaTeX at={[0.17, 0.09]} tex="\theta" color={Theme.green} />

                        <g className="fragment">
                            <Line.PointAngle
                                point={[Math.cos(theta) * radius, Math.sin(theta) * radius]}
                                angle={tangentAngle}
                                color={Theme.blue}
                                weight={3}
                            />

                            <LaTeX
                                at={[
                                    Math.cos(theta) * radius + 0.25,
                                    Math.sin(theta) * radius + 0.1,
                                ]}
                                tex="\mathrm{d} \sin(\theta)"
                                color={Theme.yellow}
                            />
                            <LaTeX
                                at={[Math.cos(theta) * radius - 0.25, Math.sin(theta) * radius]}
                                tex="\mathrm{d} \theta"
                                color={Theme.yellow}
                            />

                            <Polygon
                                points={[
                                    [Math.cos(theta) * radius, Math.sin(theta) * radius],
                                    [Math.cos(theta) * radius, Math.sin(theta) * radius + df],
                                    [Math.cos(theta) * radius - dx, Math.sin(theta) * radius + df],
                                ]}
                                color={Theme.yellow}
                            />
                        </g>

                        <g className="fragment">
                            <LaTeX
                                at={[2.4, 1.2]}
                                tex={String.raw`
                                \begin{aligned}
                                &
                                \text{Das } \textcolor{${MafsColors.yellow}}{\text{gelbe}}
                                \text{ und das } \textcolor{${MafsColors.green}}{\text{grüne}}
                                \text{ Dreieck sind} \\
                                &
                                \text{ähnlich, daher gilt:}
                                \end{aligned}
                            `}
                            />

                            <LaTeX
                                at={[2.4, 0.6]}
                                tex={String.raw`
                                \textcolor{${MafsColors.yellow}}{
                                    \dfrac{\mathrm{d} \sin(\theta)}{\mathrm{d} \theta}
                                }
                                =
                                \textcolor{${MafsColors.green}}{
                                    \dfrac{\cos(\theta)}{1}
                                }
                                =
                                \textcolor{${MafsColors.green}}{\cos(\theta)}
                            `}
                            />
                        </g>
                    </g>
                </Mafs>
            </div>
        </Slide>
    );
}
