import { Deck, Slide } from '@revealjs/react';
import RevealMath from 'reveal.js/plugin/math';
import 'reveal.js/reveal.css';
import 'reveal.js/theme/moon.css';
import './App.css';
import In from './course-variant';
import { LATEX_MACROS } from './latex.macros';
import BackPropagation from './slides/BackProp/BackPropagation';
import BinomialPerspective from './slides/BinomialPerspective';
import CoordinateSystems from './slides/CoordinateSystems';
import DerivativeAdditionRule from './slides/Derivatives/DerivativeAdditionRule';
import DerivativePowerRule from './slides/Derivatives/DerivativePowerRule';
import DerivativeSine from './slides/Derivatives/DerivativeSine';
import DerivativeTasks1 from './slides/Derivatives/DerivativeTasks1';
import DifferenceQuotient from './slides/DifferenceQuotients/DifferenceQuotient';
import DifferenceQuotientTasks1 from './slides/DifferenceQuotients/DifferenceQuotientTasks1';
import DifferenceQuotientTasks2 from './slides/DifferenceQuotients/DifferenceQuotientTasks2';
import LinearFunctionsIntro from './slides/LinearFunctions/LinearFunctionsIntro';
import LinearFunctionsTasks1 from './slides/LinearFunctions/LinearFunctionsTasks1';
import LinearFunctionsTasks2 from './slides/LinearFunctions/LinearFunctionsTasks2';
import NumberLine from './slides/NumberLine';
import PositionalNotation from './slides/PositionalNotation';
import TermsMiscellaneous from './slides/TermsMiscellaneous';
import TrigAstronomy from './slides/TrigAstronomy';
import TrigonometryIntro from './slides/TrigonometryIntro';
import TrigonometryRadians from './slides/TrigonometryRadians';
import VectorsIntro from './slides/VectorsIntro';

function App() {
    return (
        <Deck
            config={{
                width: 1600,
                height: 900,
                margin: 0.06,
                center: true,
                katex: {
                    local: 'node_modules/katex',
                    // @ts-ignore
                    macros: LATEX_MACROS,
                },
                slideNumber: true,
                hash: true,
                hashOneBasedIndex: true,
                history: true,
                transition: 'zoom',
                transitionSpeed: 'fast',
                pdfSeparateFragments: false,
            }}
            plugins={[RevealMath.KaTeX]}
        >
            <In v="math">
                <Slide>
                    <h2 className="r-fit-text">Mathematik als Fundament</h2>
                    <h3 className="r-fit-text">Grundlagen für IT und Programmierung</h3>
                </Slide>

                <NumberLine />
                <PositionalNotation />
                <CoordinateSystems />
                <BinomialPerspective />
                <TermsMiscellaneous />

                <LinearFunctionsIntro />
                <LinearFunctionsTasks1 />
                <LinearFunctionsTasks2 />

                <TrigonometryIntro />
                <TrigAstronomy />
                <TrigonometryRadians />
            </In>

            <DifferenceQuotient />
            <In v="math">
                <DifferenceQuotientTasks1 />
                <DifferenceQuotientTasks2 />
                <DerivativePowerRule />
                <DerivativeAdditionRule />
                <DerivativeSine />
                <DerivativeTasks1 />

                <VectorsIntro />
            </In>

            <In v="backprop">
                <BackPropagation />
            </In>
        </Deck>
    );
}

export default App;
