import { useEffect, useState } from 'react'
import axios from 'axios'

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/erogatori/top.json';

class TopErogatori {
  
}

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
        <div>
            <span className="text-xs font-bold font-sans text-gray-700">TopList work in progress...</span>
        </div>
    )
}