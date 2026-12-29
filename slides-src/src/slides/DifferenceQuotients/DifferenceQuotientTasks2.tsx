import { Slide } from '@revealjs/react';
import MathEl from '../../common/MathEl';

export default function DifferenceQuotientTasks1() {
    return (
        <Slide>
            <h2>Differenzenquotienten</h2>

            <div className="r-stretch">
                <ol className="main-tasks">
                    <li>
                        In einem Spiel bewegt sich eine Figur nach der Formel{' '}
                        <MathEl tex={String.raw`x(t) = 50t^2`} /> (<MathEl tex={String.raw`x`} /> in
                        Pixeln, <MathEl tex={String.raw`t`} /> in Sekunden).
                    </li>

                    <ol className="sub-tasks">
                        <li>
                            Wie schnell ist die Figur im Mittel zwischen{' '}
                            <MathEl tex={String.raw`t=1`} /> und <MathEl tex={String.raw`t=2`} />?
                        </li>

                        <li>
                            Wie schnell ist sie genau im Zeitpunkt <MathEl tex={String.raw`t=1`} />?
                        </li>

                        <li>
                            Wie schnell ist sie bei <MathEl tex={String.raw`t=0`} />? Warum heißt so
                            eine Bewegung in der Animation „ease-in“?
                        </li>
                    </ol>
                </ol>
            </div>
        </Slide>
    );
}
