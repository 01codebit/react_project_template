import { Slider } from '@base-ui/react/slider';
import { DirectionProvider } from '@base-ui/react/direction-provider';

const LEFT_MIN = 50;
const RIGHT_MIN = 0;
const LEFT_MAX = 0;
const RIGHT_MAX = 50;
const LEFT_MARKS = [0, 10, 20, 30, 40, 50];
const RIGHT_MARKS = [0, 10, 20, 30, 40, 50];


export function PriceRangeHalf(
    {defaultValue, min, max, step, MARKS, direction}: 
    Readonly<{defaultValue: number, min: number, max: number, step: number, MARKS: number[], direction: 'left-to-right' | 'right-to-left'}>) {

    return (
    <div className="pointer-events-auto grow">
        <DirectionProvider direction={direction === 'left-to-right' ? 'ltr' : 'rtl'}>
            <Slider.Root defaultValue={defaultValue} min={min} max={max} step={step}>
            <Slider.Control className={`flex touch-none items-center py-2.5 px-4 select-none ${direction === 'left-to-right' ? 'bg-gradient-to-r rounded-r-xl' : 'bg-gradient-to-l rounded-l-xl'} from-red-500 to-red-900 via-red-800 dark:from-neutral-800 dark:to-neutral-950 border border-neutral-300 dark:border-neutral-600`}>
                <Slider.Track className="h-1 w-full bg-neutral-200 select-none dark:bg-neutral-800">
                <Slider.Indicator className="bg-neutral-950 select-none dark:bg-white" />
                {MARKS.map((mark) => (
                    <div
                    key={mark}
                    aria-hidden
                    className="absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-neutral-950 dark:bg-white"
                    style={{ left: `${valueToPercent(mark, min, max)}%` }}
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
                    style={{ left: `${valueToPercent(mark, min, max)}%` }}
                >
                    {mark}
                </span>
                ))}
            </div>
            </Slider.Root>
        </DirectionProvider>
    </div>
    );
}



export default function PriceRange() {
  return (
    <div className="pointer-events-auto w-full flex gap-1 h-[3rem]">
        <PriceRangeHalf defaultValue={25} min={LEFT_MIN} max={LEFT_MAX} step={1} MARKS={LEFT_MARKS} direction="right-to-left"/>
            <div className="text-center h-[2rem] bg-neutral-200 dark:bg-neutral-800 rounded-md border border-neutral-300 dark:border-neutral-600 px-2 py-1 font-bold text-neutral-500 dark:text-white">08/17</div>
        <PriceRangeHalf defaultValue={25} min={RIGHT_MIN} max={RIGHT_MAX} step={1} MARKS={RIGHT_MARKS} direction="left-to-right"/>
    </div>
  );
}

function valueToPercent(value: number, MIN: number, MAX: number) {

    return ((value - MIN) / (MAX - MIN)) * 100;
}
