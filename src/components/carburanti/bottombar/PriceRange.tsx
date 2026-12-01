
import { Slider } from '@/components/ui/slider';
 
export default function PriceRange() {
    return (
        <div id="price-range" className="pointer-events-auto grid grid-cols-3 gap-4">
            <Slider defaultValue={[25]} min={1} max={50} step={1} className="mx-auto w-full max-w-xs"/>
            <div className="text-center">08/17</div>
            <Slider defaultValue={[25]} min={1 } max={50} step={1} className="mx-auto w-full max-w-xs"/>
        </div>
    );
}