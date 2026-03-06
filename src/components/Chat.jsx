export default function Chat(){

return(

<div className="bg-[#111827] rounded-2xl p-4 h-full flex flex-col">

<h2 className="font-semibold mb-4">
Live Chat
</h2>

<div className="flex-1 space-y-3 text-sm text-gray-300 overflow-y-auto">

<div className="bg-[#1f2937] p-2 rounded-lg w-fit">
User1 : Seru!
</div>

<div className="bg-[#1f2937] p-2 rounded-lg w-fit">
User2 : Lagu apa ini?
</div>

</div>

<input
className="mt-4 bg-[#1f2937] p-2 rounded-lg outline-none"
placeholder="Type message..."
/>

</div>

)

}