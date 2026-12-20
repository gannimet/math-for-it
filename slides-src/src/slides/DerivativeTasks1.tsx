import { Fragment, Slide } from '@revealjs/react';
import MathEl from '../common/MathEl';

export default function DerivativeTasks1() {
    return (
        <Slide>
            <h2>Ableitungen</h2>

            <div className="r-stretch">
                <ol className="main-tasks">
                    <li>Bestimme die Ableitungen folgender Funktionen.</li>

                    <ol className="sub-tasks inline" style={{ rowGap: '24px' }}>
                        <li>
                            <MathEl tex={String.raw`f(x) = 5x^3`} />
                        </li>
                        <li>
                            <MathEl tex={String.raw`g(x) = (x+3)^2`} />
                        </li>
                        <li>
                            <MathEl tex={String.raw`h(x) = 12x^2-4`} />
                        </li>
                        <li>
                            <MathEl tex={String.raw`i(x) = (x^4+1)^2`} />
                        </li>
                        <li>
                            <MathEl tex={String.raw`j(x) = \dfrac{1}{x}`} />
                        </li>
                        <li>
                            <MathEl tex={String.raw`k(x) = \sin(x) \cdot x^2`} />
                        </li>
                    </ol>

                    <Fragment>
                        <li>
                            Eine künstliche Intelligenz lernt durch das Optimieren einer
                            einstellbaren Zahl <MathEl tex={String.raw`w`} />, dem „Gewicht“.
                            Angenommen, ihr Fehler hängt nach folgender Vorschrift von{' '}
                            <MathEl tex={String.raw`w`} /> ab:{' '}
                            <MathEl tex={String.raw`E(w) = (w − 4)^2 + 1`} />.
                        </li>

                        <ol className="sub-tasks">
                            <li>
                                Bestimme die Steigung von <MathEl tex={String.raw`E`} /> an den
                                Stellen <MathEl tex={String.raw`w=1`} />,{' '}
                                <MathEl tex={String.raw`w=6`} /> und{' '}
                                <MathEl tex={String.raw`w=4`} />.
                            </li>

                            <li>
                                Die KI soll ihren Fehler minimieren. Sollte sie das Gewicht bei{' '}
                                <MathEl tex={String.raw`w=1`} /> dafür vergrößern oder verkleinern?
                                Wie ist es bei <MathEl tex={String.raw`w=6`} /> und{' '}
                                <MathEl tex={String.raw`w=4`} />?
                            </li>
                        </ol>
                    </Fragment>
                </ol>
            </div>
        </Slide>
    );
}
