export default function Waveform(){

return(

<div className="flex items-end gap-1 h-24">

{[...Array(40)].map((_,i)=>(

<div
key={i}
className="w-1 bg-purple-500 animate-pulse"
style={{height:Math.random()*80}}
></div>

))}

</div>

)

}