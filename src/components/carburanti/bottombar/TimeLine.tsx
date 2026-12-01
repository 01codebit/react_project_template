import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import '../../../style/timeline.css';
 
export default function TimeLine() {
    return (
        <div id="timeline" className="pointer-events-auto flex items-center">
            <RangeSlider />
        </div>
    );
}