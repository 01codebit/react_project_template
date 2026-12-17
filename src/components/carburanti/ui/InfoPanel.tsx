import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { useRef, useContext, useEffect, useState } from 'react'
import Draggable from 'react-draggable'

import { SelectedImpianto, ContextData } from "../context/AppContext"
import type { Impianto } from "../model/Impianto"

export default function InfoPanel() {
	const nodeRef = useRef(null);
	const target = useContext(SelectedImpianto);
	const contextData = useContext(ContextData);

	function handleExit() {
		target?.onSelectImpianto(null);
	}

	const [markerData, setMarkerData] = useState<Impianto | null>(null);


	useEffect(() => {
		if (target) {
			let k = contextData?.impianti?.find(x => target.currentSelectedImpianto?.IdImpianto == x._id.toString())
			if (k) {
				console.log("[InfoPanel] found k: " + JSON.stringify(k));
				setMarkerData(k);
			}
			else {
				console.log("[InfoPanel] impianto not found! (id: " + target.currentSelectedImpianto?.IdImpianto + ")");
			}
		}
	})

	return (
		<>
			{ target?.currentSelectedImpianto && <Draggable bounds="parent" nodeRef={nodeRef}>
			<Card className="w-full max-w-sm absolute top-1/2 left-1/2 pointer-events-auto border-1 border-gray-900 bg-gradient-to-b from-gray-700/70 to-gray-900/70 hover:bg-gray-800" ref={nodeRef}>
				<CardHeader className={undefined}>
					<CardTitle className={undefined}>{markerData?.Nome}
						<div className='font-size-s'>{target?.currentSelectedImpianto?.IdImpianto}</div>
					</CardTitle>
					<CardDescription className={undefined}>
						{markerData?.Indirizzo}
					</CardDescription>
					<CardAction className={undefined}>
							<Button className={undefined} onClick={handleExit}>X</Button>
					</CardAction>
				</CardHeader>
					<CardContent className={undefined}>
						<div>Prezzi</div>
						<div>Storico</div>
				</CardContent>
			</Card>
			</Draggable>}
		</>
  )
}
