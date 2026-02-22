import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="bg-slate-900 min-h-screen text-white">
      
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 bg-slate-800">
          {children}
        </main>
      </div>

    </div>
  );
}

export default DashboardLayout;
