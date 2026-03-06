import { useRef, useState, useEffect } from "react"
import { FaPlay, FaPause } from "react-icons/fa"

export default function Player({station}){

const audioRef = useRef(null)
const [playing,setPlaying] = useState(false)

useEffect(()=>{

if(audioRef.current){

audioRef.current.src = station.stream
audioRef.current.play()
setPlaying(true)

}

},[station])

const togglePlay = () => {

if(playing){
audioRef.current.pause()
}else{
audioRef.current.play()
}

setPlaying(!playing)

}

return(

<div className="bg-[#0f1424] p-4 flex items-center justify-between rounded-xl">

<audio ref={audioRef} />

<div>

<p className="text-sm text-gray-400">
Live Radio
</p>

<h3 className="font-semibold">
{station.name}
</h3>

</div>

<button
onClick={togglePlay}
className="text-xl bg-purple-600 p-3 rounded-full"
>

{playing ? <FaPause/> : <FaPlay/>}

</button>

</div>

)

}