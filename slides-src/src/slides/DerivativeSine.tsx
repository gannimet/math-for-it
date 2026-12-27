import { Slide } from '@revealjs/react';
import { Circle, Coordinates, LaTeX, Line, Mafs, Point, Polygon, Theme } from 'mafs';
import { useState } from 'react';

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
                <Mafs height={700} viewBox={{ x: [0, 3.5], y: [0, 1.2] }} pan={false} zoom={false}>
                    <Coordinates.Cartesian />

                    <g style={{ fontSize: '0.7em' }}>
                        <Circle center={[0, 0]} radius={radius} />
                        <Line.Segment
                            point1={[0, 0]}
                            point2={[Math.cos(theta) * radius, Math.sin(theta) * radius]}
                        />
                        <Line.Segment
                            point1={[Math.cos(theta) * radius, 0]}
                            point2={[Math.cos(theta) * radius, Math.sin(theta) * radius]}
                            color={Theme.green}
                        />
                        <LaTeX
                            at={[
                                Math.cos(theta) * radius + 0.25,
                                (Math.sin(theta) * radius) / 2 - 0.1,
                            ]}
                            tex="\sin(x)"
                            color={Theme.green}
                        />

                        <Line.PointAngle
                            point={[Math.cos(theta) * radius, Math.sin(theta) * radius]}
                            angle={tangentAngle}
                            color={Theme.blue}
                            weight={3}
                        />
                        <Point
                            x={Math.cos(theta) * radius}
                            y={Math.sin(theta) * radius}
                            color={Theme.blue}
                        />

                        <Polygon
                            points={[
                                [Math.cos(theta) * radius, Math.sin(theta) * radius],
                                [Math.cos(theta) * radius, Math.sin(theta) * radius + df],
                                [Math.cos(theta) * radius - dx, Math.sin(theta) * radius + df],
                            ]}
                            color={Theme.yellow}
                        />
                        <LaTeX
                            at={[Math.cos(theta) * radius + 0.25, Math.sin(theta) * radius + 0.1]}
                            tex="\mathrm{d} \sin(\theta)"
                            color={Theme.yellow}
                        />
                        <LaTeX
                            at={[Math.cos(theta) * radius - 0.15, Math.sin(theta) * radius + 0.3]}
                            tex="\mathrm{d} \theta"
                            color={Theme.yellow}
                        />
                    </g>
                </Mafs>
            </div>
        </Slide>
    );
}
