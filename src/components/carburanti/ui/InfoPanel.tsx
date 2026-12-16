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

import { SelectedImpianto, ContextData } from "../AppContext"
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
			<Card className="w-full max-w-sm absolute top-1/2 left-1/2 pointer-events-auto" ref={nodeRef}>
				<CardHeader className={undefined}>
					<CardTitle className={undefined}>{target?.currentSelectedImpianto?.IdImpianto}</CardTitle>
					<CardDescription className={undefined}>
						{markerData?.Nome}
					</CardDescription>
					<CardAction className={undefined}>
							<Button className={undefined} onClick={handleExit}>Close</Button>
					</CardAction>
				</CardHeader>
				<CardContent className={undefined}>
					<form>
						<div className="flex flex-col gap-6">
							<div className="grid gap-2">
								<Label htmlFor="email" className={undefined}>Email</Label>
								<Input
									id="email"
									type="email"
									placeholder="m@example.com"
									required className={undefined} />
							</div>
							<div className="grid gap-2">
								<div className="flex items-center">
									<Label htmlFor="password" className={undefined}>Password</Label>
									<a
										href="#"
										className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
									>
										Forgot your password?
									</a>
								</div>
								<Input id="password" type="password" required className={undefined} />
							</div>
						</div>
					</form>
				</CardContent>
				<CardFooter className="flex-col gap-2">
					<Button type="submit" className="w-full">
						Login
					</Button>
					<Button variant="outline" className="w-full">
						Login with Google
					</Button>
				</CardFooter>
			</Card>
			</Draggable>}
		</>
  )
}
