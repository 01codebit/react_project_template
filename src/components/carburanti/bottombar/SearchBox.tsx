// backdrop-blur-xs backdrop-grayscale

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useContext, useRef } from "react";
import { SelectedImpianto } from "../context/AppContext";


export default function SearchBox() {

	const selectedImpianto = useContext(SelectedImpianto);
	const inputRef = useRef<HTMLInputElement>(null);

	function search() {
		let id = inputRef?.current?.value;
		console.log("Tacci tua: " + id);

		if(id) selectedImpianto?.onSelect(id);
	}

	return (
		<div className="w-[10rem] h-[2.5rem] pointer-events-auto cursor-pointer ml-5 mt-5 flex flex-orizontal border-1 border-white">
			<div className="bg-white p-1">
				<Input id="input-marker-id" ref={inputRef} />
			</div>
			<div className="p-1">
				<Button onClick={search}>Search</Button>
			</div>
		</div>
	)
}
