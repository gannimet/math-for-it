import { Slide } from '@revealjs/react';
import { Coordinates, LaTeX, Mafs, Polygon, Theme } from 'mafs';
import { Fragment as ReactFragment } from 'react';
import { MafsColors } from '../../consts';

export type Square = {
    x: number;
    y: number;
    width: number;
};

function getXPolygon(
    square: Square,
    polygonOffset: number,
    dx: number,
    column: number,
    row: number,
) {
    return (
        <Polygon
            points={[
                [
                    square.x + column * (square.width + dx) + column * 2 * polygonOffset,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset,
                ],
                [
                    square.x +
                        column * (square.width + dx) +
                        column * 2 * polygonOffset +
                        square.width,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset,
                ],
                [
                    square.x +
                        column * (square.width + dx) +
                        column * 2 * polygonOffset +
                        square.width,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset - square.width,
                ],
                [
                    square.x + column * (square.width + dx) + column * 2 * polygonOffset,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset - square.width,
                ],
            ]}
            color={Theme.foreground}
        />
    );
}

function getDXStripesVertical(
    square: Square,
    polygonOffset: number,
    dx: number,
    column: number,
    row: number,
) {
    return (
        <Polygon
            points={[
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset +
                        dx,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset +
                        dx,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset - square.width,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset,
                    square.y - row * (square.width + dx) - row * 2 * polygonOffset - square.width,
                ],
            ]}
            color={Theme.yellow}
        />
    );
}

function getDXStripesHorizontal(
    square: Square,
    polygonOffset: number,
    dx: number,
    column: number,
    row: number,
) {
    return (
        <Polygon
            points={[
                [
                    square.x + column * (square.width + dx) + column * 2 * polygonOffset,
                    square.y - (row + 1) * square.width - row * dx - (row * 2 + 1) * polygonOffset,
                ],
                [
                    square.x +
                        column * (square.width + dx) +
                        column * 2 * polygonOffset +
                        square.width,
                    square.y - (row + 1) * square.width - row * dx - (row * 2 + 1) * polygonOffset,
                ],
                [
                    square.x +
                        column * (square.width + dx) +
                        column * 2 * polygonOffset +
                        square.width,
                    square.y -
                        (row + 1) * square.width -
                        row * dx -
                        (row * 2 + 1) * polygonOffset -
                        dx,
                ],
                [
                    square.x + column * (square.width + dx) + column * 2 * polygonOffset,
                    square.y -
                        (row + 1) * square.width -
                        row * dx -
                        (row * 2 + 1) * polygonOffset -
                        dx,
                ],
            ]}
            color={Theme.yellow}
        />
    );
}

function getDXVanishingSquares(
    square: Square,
    polygonOffset: number,
    dx: number,
    column: number,
    row: number,
) {
    return (
        <Polygon
            points={[
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset,
                    square.y - (row + 1) * square.width - row * dx - (row * 2 + 1) * polygonOffset,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset +
                        dx,
                    square.y - (row + 1) * square.width - row * dx - (row * 2 + 1) * polygonOffset,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset +
                        dx,
                    square.y -
                        (row + 1) * square.width -
                        row * dx -
                        (row * 2 + 1) * polygonOffset -
                        dx,
                ],
                [
                    square.x +
                        (column + 1) * square.width +
                        column * dx +
                        (column * 2 + 1) * polygonOffset,
                    square.y -
                        (row + 1) * square.width -
                        row * dx -
                        (row * 2 + 1) * polygonOffset -
                        dx,
                ],
            ]}
            color={Theme.yellow}
        />
    );
}

export default function DerivativePowerRuleMultiple() {
    const SQUARE: Square = { x: -8.5, y: 2, width: 2 };
    const dx = 0.5;
    const polygonOffset = 0.03;

    return (
        <Slide data-auto-animate>
            <h2>Ableitungsregeln</h2>

            <div className="r-stretch">
                <Mafs height={700} viewBox={{ x: [-9, 9], y: [-4, 4] }} pan={false} zoom={false}>
                    <g data-id="derivative-rule-coords">
                        <Coordinates.Cartesian xAxis={false} yAxis={false} />
                    </g>

                    <g style={{ fontSize: '0.7em' }}>
                        <LaTeX tex={String.raw`f(x) = 4x^2`} at={[-7.5, 3.5]} />
                    </g>

                    <g className="fragment" style={{ fontSize: '0.7em' }}>
                        {[0, 1].map((column) => {
                            return [0, 1].map((row) => {
                                return (
                                    <ReactFragment key={`d-polygons-${column}-${row}`}>
                                        {getXPolygon(SQUARE, polygonOffset, dx, column, row)}
                                        {getDXStripesVertical(
                                            SQUARE,
                                            polygonOffset,
                                            dx,
                                            column,
                                            row,
                                        )}
                                        {getDXStripesHorizontal(
                                            SQUARE,
                                            polygonOffset,
                                            dx,
                                            column,
                                            row,
                                        )}
                                        {getDXVanishingSquares(
                                            SQUARE,
                                            polygonOffset,
                                            dx,
                                            column,
                                            row,
                                        )}
                                        {
                                            <LaTeX
                                                at={[
                                                    SQUARE.x +
                                                        column * (SQUARE.width + dx) +
                                                        column * 2 * polygonOffset +
                                                        SQUARE.width / 2,
                                                    SQUARE.y -
                                                        row * (SQUARE.width + dx) -
                                                        row * 2 * polygonOffset -
                                                        SQUARE.width / 2,
                                                ]}
                                                tex={String.raw`x^2`}
                                            />
                                        }
                                    </ReactFragment>
                                );
                            });
                        })}

                        {/* x labels */}
                        <LaTeX at={[SQUARE.x + SQUARE.width / 2, SQUARE.y + 0.4]} tex="x" />
                        <LaTeX
                            at={[
                                SQUARE.x + (SQUARE.width * 3) / 2 + dx + 2 * polygonOffset,
                                SQUARE.y + 0.4,
                            ]}
                            tex="x"
                        />
                        <LaTeX at={[SQUARE.x - 0.35, SQUARE.y - SQUARE.width / 2]} tex="x" />
                        <LaTeX
                            at={[
                                SQUARE.x - 0.35,
                                SQUARE.y - (SQUARE.width * 3) / 2 - dx - 2 * polygonOffset,
                            ]}
                            tex="x"
                        />

                        {/* dx labels */}
                        <LaTeX
                            at={[SQUARE.x + SQUARE.width + polygonOffset + dx / 2, SQUARE.y + 0.4]}
                            tex="\mathrm{d} x"
                            color={Theme.yellow}
                        />
                        <LaTeX
                            at={[
                                SQUARE.x + 2 * SQUARE.width + 3 * polygonOffset + (dx * 3) / 2,
                                SQUARE.y + 0.4,
                            ]}
                            tex="\mathrm{d} x"
                            color={Theme.yellow}
                        />
                        <LaTeX
                            at={[SQUARE.x - 0.5, SQUARE.y - SQUARE.width - polygonOffset - dx / 2]}
                            tex="\mathrm{d} x"
                            color={Theme.yellow}
                        />
                        <LaTeX
                            at={[
                                SQUARE.x - 0.5,
                                SQUARE.y - 2 * SQUARE.width - 3 * polygonOffset - (dx * 3) / 2,
                            ]}
                            tex="\mathrm{d} x"
                            color={Theme.yellow}
                        />
                    </g>

                    <g className="fragment" style={{ fontSize: '0.7em' }}>
                        <LaTeX
                            at={[1.5, 3]}
                            tex={String.raw`
                                \textcolor{${MafsColors.yellow}}{\mathrm{d}f(x)}
                                =
                                \textcolor{${MafsColors.yellow}}{8x \, \mathrm{d}x}
                                +
                                \textcolor{${MafsColors.yellow}}{4(\mathrm{d}x)^2}
                            `}
                        />
                    </g>

                    <g className="fragment" style={{ fontSize: '0.7em' }}>
                        <LaTeX
                            at={[2.75, 1]}
                            tex={String.raw`
                                \begin{aligned}
                                    &\text{Für das Verhältnis „rise over run“} \\
                                    &\text{wieder durch } \textcolor{${MafsColors.yellow}}{\mathrm{d}x} \text{ teilen:}
                                \end{aligned}
                            `}
                        />

                        <LaTeX
                            at={[1.55, -1]}
                            tex={String.raw`
                                \dfrac{\mathrm{d}f(x)}{\mathrm{d}x}
                                = 8x + 4 \, \mathrm{d}x
                                = 8x
                            `}
                        />
                    </g>
                </Mafs>
            </div>
        </Slide>
    );
}
