export default function StationCard({station,onSelect}){

return(

<div
onClick={()=>onSelect(station)}
style={{willChange:"transform"}}
className="bg-[#111827] rounded-xl overflow-hidden cursor-pointer 
transform transition  hover:scale-105 hover:bg-[#1f2937]"
>

<img
src={station.image}
className="h-32 w-full object-cover"
/>

<div className="p-3">

<h3 className="font-semibold">
{station.name}
</h3>

<p className="text-sm text-gray-400">
{station.category}
</p>

</div>

</div>

)

}