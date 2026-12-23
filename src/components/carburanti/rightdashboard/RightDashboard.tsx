import { Button } from "@base-ui/react/button";
import TopList from "./TopList";
import { useContext, useState } from "react";
import { SelectedFascia } from "../context/AppContext";

export default function RightDashboard() {

	const [fascia, setFascia] = useState("Superiori");
	const [fasciaNum, setFasciaNum] = useState(2);

	const selectedFascia = useContext(SelectedFascia);
	
	function handleClickSuperiori() {
		console.log("clicked on Superiori");
		setFascia("Superiori");
		setFasciaNum(2);
		selectedFascia?.onSelect(2);
	}

	function handleClickInferiori() {
		console.log("clicked on Inferiori");
		setFascia("Inferiori");
		setFasciaNum(1);
		selectedFascia?.onSelect(1);
	}


    return (
		<div className="absolute top-0 right-0 w-[14rem] flex flex-col items-center mt-40">
			<div className="flex flex-row">
				<Button key={ "Superiori" } className={`flex-grow border-1 border-gray-900 border-b-3 ${fascia=="Superiori" ? "bg-gray-900 text-gray-400 border-b-gray-500" : "bg-gray-600 text-gray-800 border-b-gray-600" } text-sm px-2 py-1 pointer-events-auto`} onClick={handleClickSuperiori}>Superiori</Button>
				<Button key={ "Inferiori" } className={`flex-grow border-1 border-gray-900 border-b-3 ${fascia=="Inferiori" ? "bg-gray-900 text-gray-400 border-b-gray-500" : "bg-gray-600 text-gray-800 border-b-gray-600" } text-sm px-2 py-1 pointer-events-auto`} onClick={handleClickInferiori}>Inferiori</Button>
			</div>
			<TopList fascia={fasciaNum}/>
		</div>
    )
}