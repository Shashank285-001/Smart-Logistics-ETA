function Sidebar() {
  return (
    <div className="w-64 bg-slate-950 min-h-screen p-6 border-r border-slate-700">
      <ul className="space-y-6 text-gray-300">
        <li className="hover:text-cyan-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-cyan-400 cursor-pointer">Shipments</li>
        <li className="hover:text-cyan-400 cursor-pointer">Tracking</li>
        <li className="hover:text-cyan-400 cursor-pointer">Analytics</li>
      </ul>
    </div>
  );
}

export default Sidebar;
