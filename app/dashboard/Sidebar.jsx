import { Calendar, Users, FileText, Home } from 'lucide-react';
import Link from "next/link";

export function  Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'doctors', label: 'Doctors', icon: Users },
    { id: 'content', label: 'Content', icon: FileText },
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-screen">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 flex items-center mt-2">
          <Home className="w-4 h-4 mr-1" />
          Back to Website
        </Link>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                  : 'text-gray-700'
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}