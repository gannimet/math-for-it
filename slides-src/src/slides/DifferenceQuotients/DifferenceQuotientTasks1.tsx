import { Fragment, Slide } from '@revealjs/react';
import MathEl from '../../common/MathEl';

export default function DifferenceQuotientTasks1() {
    return (
        <Slide>
            <h2>Differenzenquotienten</h2>

            <div className="r-stretch">
                <ol className="main-tasks">
                    <li>
                        Eine Pixelzeile eines Graustufenbildes hat folgende Helligkeiten (0 =
                        schwarz, 255 = weiß): 20, 22, 21, 23, 180, 182, 181.
                        <ol className="sub-tasks">
                            <li>Wo im Bild befindet sich vermutlich eine Kante?</li>

                            <li>
                                Inwiefern ist das ein Differenzenquotient? Was ist hier{' '}
                                <MathEl tex={String.raw`h`} />?
                            </li>
                        </ol>
                    </li>

                    <Fragment>
                        <li>
                            Gegeben sei die Funktion <MathEl tex={String.raw`f(x) = x^2`} />.
                            <ol className="sub-tasks">
                                <li>
                                    Berechne für <MathEl tex={String.raw`f(x)`} /> an der Stelle{' '}
                                    <MathEl tex={String.raw`x = 3`} /> den Differenzenquotienten für{' '}
                                    <MathEl tex={String.raw`h = 0.1`} />,{' '}
                                    <MathEl tex={String.raw`h = 0.01`} /> und{' '}
                                    <MathEl tex={String.raw`h = 0.001`} />.
                                </li>

                                <li>
                                    Gedankenexperiment: Ein Rechner kann jede Zahl nur mit 8
                                    gültigen Ziffern speichern. Was kommt dann für{' '}
                                    <MathEl tex={String.raw`h = 0,000000001`} /> heraus? Warum ist „
                                    <MathEl tex={String.raw`h`} /> möglichst klein wählen“ am
                                    Computer nicht unbedingt eine gute Idee?
                                </li>
                            </ol>
                        </li>
                    </Fragment>
                </ol>
            </div>
        </Slide>
    );
}
