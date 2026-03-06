import { stations } from "../data/stations"
import StationCard from "./StationCard"

export default function StationList({onSelect}){

return(

<div>

<h2 className="text-xl font-bold mb-4 text-right">
Radio Stations
</h2>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

{stations.map(station=>(
<StationCard
key={station.id}
station={station}
onSelect={onSelect}
/>
))}

</div>

</div>

)

}