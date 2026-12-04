// import RangeSlider from 'react-range-slider-input';
// import 'react-range-slider-input/dist/style.css';
// import '../../../style/timeline.css';
 
// export default function TimeLine() {
//     return (
//         <div id="timeline" className="pointer-events-auto flex items-center">
//             <RangeSlider />
//         </div>
//     );
// }

import { Slider } from '@base-ui/react/slider';

const MIN = 0;
const MAX = 50;
const MARKS = [0, 10, 20, 30, 40, 50];


export default function TimeLine() {
    return (
    <div className="pointer-events-auto grow h-[2rem]">
            <Slider.Root defaultValue={MAX} min={MIN} max={MAX} step={1}>
            <Slider.Control className="flex touch-none items-center py-2.5 px-4 select-none bg-gradient-to-b from-sky-500 to-sky-900 dark:from-neutral-800 dark:to-neutral-950 rounded-xl border border-neutral-300 dark:border-neutral-600">
                <Slider.Track className="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
                <Slider.Indicator className="bg-neutral-950 select-none dark:bg-white" />
                {MARKS.map((mark) => (
                    <div
                    key={mark}
                    aria-hidden
                    className="absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-950 dark:bg-white"
                    style={{ left: `${valueToPercent(mark, MIN, MAX)}%` }}
                    />
                ))}
                <Slider.Thumb
                    aria-label="Volume"
                    className="w-1 h-4 border border-red-600 bg-red-600 select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-950 dark:has-[:focus-visible]:outline-white dark:border-white dark:bg-neutral-950"
                />
                </Slider.Track>
            </Slider.Control>
            <div className="relative h-4 select-none mx-4" aria-hidden>
                {MARKS.map((mark) => (
                <span
                    key={mark}
                    className="absolute -translate-x-1/2 text-xs whitespace-nowrap text-neutral-600 dark:text-neutral-400"
                    style={{ left: `${valueToPercent(mark, MIN, MAX)}%` }}
                >
                    {mark}
                </span>
                ))}
            </div>
            </Slider.Root>
    </div>
    );
}

function valueToPercent(value: number, MIN: number, MAX: number) {

    return ((value - MIN) / (MAX - MIN)) * 100;
}
