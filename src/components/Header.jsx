
import { Search } from "lucide-react";

export default function Header() {
  return (
    <div className="w-full bg-gray-50 border-b border-gray-200">
      
      {/*  Search & Tabs Section */}
      <div className="px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          
          {/* Search Bar */}
          <div className="flex-1 relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search the creative world at work"
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Tabs (Desktop Only) */}
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-black text-white">
              Projects
            </button>
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-white text-gray-700 border border-gray-300 hover:border-gray-400">
              Images
            </button>
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-white text-gray-700 border border-gray-300 hover:border-gray-400">
              Prototypes
            </button>
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-white text-gray-700 border border-gray-300 hover:border-gray-400">
              Streams
            </button>
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-white text-gray-700 border border-gray-300 hover:border-gray-400">
              People
            </button>
            <button className="px-4 py-2 font-medium text-sm rounded-full bg-white text-gray-700 border border-gray-300 hover:border-gray-400">
              Moodboards
            </button>
          </div>
        </div>
      </div>

     
    </div>
  );
}
