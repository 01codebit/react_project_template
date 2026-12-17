import { useEffect, useState } from 'react'
import axios from 'axios'

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/erogatori/top.json';

class TopErogatori {
  
}

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`
)


export default function TopList() {

    // const [topErogatori, setTopErogatori] = useState<TopErogatori | null>(null);

    useEffect(() => {
        axios.get(endpoint)
            .then(response => {
                // console.log(response.data.response[0]);
                // setTopErogatori(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching top erogatori:', error);
            });
    }, []);

    return (
        <div className="h-[300px] overflow-y-scroll w-[90%] pointer-events-auto cursor-pointer scroll-smooth border-1 border-black">
			{tags.map((tag) => (
				<div key={tag} className="w-full text-xs font-bold font-sans text-gray-700 px-5 mb-2 bg-sky-500">{tag}</div>
			))}
        </div>
    )
}