import { ScrollAreaDemo } from "./ScrollAreaDemo";
import TopList from "./TopList";

// backdrop-blur-xs backdrop-grayscale

export default function RightDashboard() {
    return (
		<div className="absolute top-0 right-0 w-[18rem] flex flex-col items-center mt-50">
			<TopList />
			{/* <ScrollAreaDemo /> */}
		</div>
    )
}