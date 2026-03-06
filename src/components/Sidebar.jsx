export default function Sidebar({open, setOpen}) {
  return (
    <div className={`
      fixed md:static
      top-0 left-0
      h-full w-60
      bg-[#0f1424]
      p-6
      transform transition-transform duration-300
      ${open ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0
      z-50
    `}>
      
      {/* tombol close di HP */}
      <button
        className="absolute top-4 right-4 text-white text-lg md:hidden"
        onClick={() => setOpen(false)}
      >
        ✕
      </button>

      <h1 className="text-purple-400 text-2xl font-bold mb-10">
        Imamsyah-Jr FM
      </h1>

      <nav className="flex flex-col gap-4 text-gray-400">
        <div className="text-white font-semibold cursor-pointer">Home</div>
        <div className="hover:text-white cursor-pointer">Explore</div>
        <div className="hover:text-white cursor-pointer">Podcast</div>
        <div className="hover:text-white cursor-pointer">Favorite</div>
        <div className="hover:text-white cursor-pointer">Schedule</div>
      </nav>
    </div>
  )
}