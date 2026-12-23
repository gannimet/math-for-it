import { Slide } from '@revealjs/react';
import { Coordinates, LaTeX, Mafs, Polygon, Theme } from 'mafs';
import { Fragment as ReactFragment } from 'react';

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

                    <g className="fragment">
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
                                    </ReactFragment>
                                );
                            });
                        })}
                    </g>
                </Mafs>
            </div>
        </Slide>
    );
}
