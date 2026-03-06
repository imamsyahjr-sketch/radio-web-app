import Waveform from "./Waveform"

export default function NowPlaying(){

return(

<div className="bg-[#111827] p-6 rounded-2xl">

<p className="text-gray-400 text-sm">
NOW PLAYING
</p>

<h2 className="text-2xl font-bold mb-6">
Morning Vibes with DJ Rara
</h2>

<Waveform/>

</div>

)

}