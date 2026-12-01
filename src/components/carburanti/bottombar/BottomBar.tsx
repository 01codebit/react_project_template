import PriceRange from './PriceRange';
import TimeLine from './TimeLine';

export default function BottomBar() {
    return (
        <div className="absolute bottom-0 w-full h-[4rem] grid grid-cols-3 gap-4">
            <div> </div>
            <div className="w-full grid grid-rows-2 gap-4">
                <PriceRange />
                <TimeLine />
            </div>
            <div> </div>
        </div>
    )
}