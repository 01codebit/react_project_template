import { createElement, useRef, useState } from "react";
import { CardDemo } from "../../CardDemo"
import type { ImpiantoMarker } from "../model/ImpiantoMarker";
import React from "react";

// export default function PanelsLayer() {

// 	const uiLayer = useRef(null);

// 	return (
// 		<div id="Panels_Layer" ref={uiLayer} className="absolute top-0 left-0 h-full w-full pointer-events-none">
// 			{/*data ?? <CardDemo />*/}
//         </div>
//     )
// }

// export function handleMarkerClick(target: ImpiantoMarker) {
// 	console.log("Clicked on " + target);
// }


export default class PanelsLayer extends React.Component {
	
    addChild(target: ImpiantoMarker) {
		console.log("Clicked on " + target);
    }

    render() {
		return (
			<div id="Panels_Layer" className="absolute top-0 left-0 h-full w-full pointer-events-none">
				{/* this.state ?? <CardDemo /> */}
	        </div>
		)
	}
};