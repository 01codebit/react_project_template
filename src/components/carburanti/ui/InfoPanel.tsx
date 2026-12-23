import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useRef, useContext, useEffect, useState } from 'react'
import Draggable from 'react-draggable'

import { SelectedImpianto, ContextData } from "../context/AppContext"
import type Impianto from "../model/Impianto"

export default function InfoPanel() {
	const nodeRef = useRef(null);
	const target = useContext(SelectedImpianto);
	const contextData = useContext(ContextData);

	const [tabSwitch, setTabSwitch] = useState<string>("Prezzi...");

	const [markerData, setMarkerData] = useState<Impianto | null>(null);

	function handleExit() {
		target?.onSelect(null);
	}

	function handleSwitchPrezzi()
	{
		if (tabSwitch != 'Prezzi...')
			setTabSwitch('Prezzi...');
	}

	function handleSwitchStorico()
	{
		if (tabSwitch != 'Storico...')
			setTabSwitch('Storico...');
	}

	useEffect(() => {
		if (target) {
			let k = contextData?.impianti?.find(x => target.currentId == x._id.toString());
			if (k) {
				console.log("[InfoPanel] found k: " + JSON.stringify(k));
				setMarkerData(k);
			}
			else {
				console.log("[InfoPanel] impianto not found! (id: " + target.currentId + ")");
			}
		}
	})

	return (
		<>
			{ target?.currentId && <Draggable bounds="parent" nodeRef={nodeRef}>
			<Card className="w-full p-0 max-w-sm absolute top-1/2 left-1/2 pointer-events-auto border-1 border-gray-900 bg-gradient-to-b from-gray-700 to-gray-900" ref={nodeRef}>
					<CardHeader className={undefined}>
						<CardTitle className={undefined}>
						<div className='text-gray-300 text-xs'>{target?.currentId}</div>
						<div className="text-white font-bold">{markerData?.Nome}</div>
					</CardTitle>
					<CardDescription className={undefined}>
						<div>{markerData?.Gestore}</div>
						<div>{markerData?.Indirizzo} ({markerData?.CodiceProvincia})</div>
					</CardDescription>
					<CardAction className={undefined}>
							<Button className={undefined} onClick={handleExit}>X</Button>
					</CardAction>
				</CardHeader>
				<CardContent className={undefined}>
					<Button onClick={handleSwitchPrezzi}>Prezzi</Button>
					<Button onClick={handleSwitchStorico}>Storico</Button>
						<div>{tabSwitch}</div>
				</CardContent>
			</Card>
			</Draggable>}
		</>
  )
}
