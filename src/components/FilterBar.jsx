import {  ChevronDown } from "lucide-react";

import cf from "../assets/icon/cf.svg"
import tools from "../assets/icon/tools.svg"
import color from "../assets/icon/color.svg"
import location from "../assets/icon/location.svg"
import schoolar from "../assets/icon/schoolar.svg"
import assests from "../assets/icon/link.svg"
import subs from "../assets/icon/subs.svg"

const FilterBar = () => {
  return (
    <div>
       {/*  Filters & Sort Section */}
      <div className="px-8 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between gap-8">
          
          {/* Filters */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src={cf} alt="Creative Fields" className="w-4 h-4" />
              Creative Fields
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src={tools} alt="Tools" className="w-4 h-4" />
              Tools
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src={color} alt="Color" className="w-4 h-4" />
              Color
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src={location} alt="Location" className="w-4 h-4" />
              Location
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src={ schoolar} alt="Schools" className="w-4 h-4" />
              Schools
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src= {assests}  alt="Assets" className="w-4 h-4" />
              Assets
              <ChevronDown size={16} />
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm transition-colors">
              <img src= {subs}  alt="Subscriptions" className="w-4 h-4" />
              Subscriptions
              <ChevronDown size={16} />
            </button>
          </div>

          {/* Sort Section */}
          <div className="flex items-center gap-2">
            <span className="text-gray-700 font-medium text-sm">Sort</span>
            <button className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 text-sm flex items-center gap-2 transition-colors">
              Recommended
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterBar
