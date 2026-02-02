import Sidebar from "./components/sidebar";

export default function AdminLayout({children}){
  return(
<main className="flex">
  <Sidebar/>
  <div className="w-full">{children}</div>
</main>
  );
}