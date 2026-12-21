import PriceRange from './PriceRange';
import SearchBox from './SearchBox';
import TimeLine from './TimeLine';

export default function BottomBar() {
    return (
        <div className="absolute bottom-0 w-full h-[7rem] grid grid-cols-3">
			<div> 
				<SearchBox />
			</div>
            <div className="w-full grid grid-rows-2 gap-4">
                <PriceRange />
                <TimeLine />
            </div>
            <div> </div>
        </div>
    )
}