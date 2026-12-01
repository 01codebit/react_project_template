import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../../../style/timeline.css';
 
export default function TimeLine() {
    return (
        <div className="pointer-events-auto backdrop-blur-xs backdrop-grayscale flex items-center">
            <RangeSlider />
        </div>
    );
}