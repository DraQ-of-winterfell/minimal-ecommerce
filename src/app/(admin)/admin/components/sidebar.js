"use client";
import { usePathname } from "next/navigation";
export default function Sidebar() {
  const links = [
    {
      name: "Dashboard",
      link: "/admin/dashboard",
      icon: ""
    },
    {
      name: "Orders",
      link: "/admin/orders",
      icon: ""
    },
    {
      name: "Products",
      link: "/admin/product",
      icon: ""
    },
    {
      name: "Customers",
      link: "/admin/customers",
      icon: ""
    },
    {
      name: "Analytics",
      link: "/admin/analytics",
      icon: ""
    },
  ];
const pathName = usePathname();



  return (
    <div className="h-screen w-[20vw] bg-white p-8 px-4 flex flex-col gap-8">
      <span className="flex items-center gap-2">
      <div className="bg-blue-600 rounded-xl w-8 h-8"/>
        <h1 className="text-2xl font-bold underline">Store Admin</h1>
      </span>
      <nav className="space-y-4">
        {links.map((link, index) => {
          const isActive = pathName === link.link || pathName.startsWith(link.link + "/");
          return(  <a key={index} href={link.link} className={`flex items-center rounded-xl p-2 gap-4${
            isActive ? "bg-blue-600 text-white": "hover:text-white hover:bg-blue-500"
          }`}>
            <div className={`rounded-xl w-6 h-6 ${
              isActive? "bg-white": "bg-blue-600"
            }`
            }/>

          
        {link.name}
        
          </a>)
})}
      </nav>
    </div>
  );
}
