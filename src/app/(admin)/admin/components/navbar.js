export default function Navbar(){
  return(
    <div className="sticky top-0 right-0 w-full">
      <nav className="bg-white py-4 px-12 b flex justify-between">
        <p className="text-2xl font-bold">
          Dashboard Overview
        </p>
        <div className="flex items-center gap-4">
          <div className="bg-gray-200 rounded-2xl p-2">
            <input className="p outline-none" placeholder="Search"/>
          </div>
          <div className="w-8 h-8 rounded-full bg-black"/>
        </div>
      </nav>
    </div>
  )
}