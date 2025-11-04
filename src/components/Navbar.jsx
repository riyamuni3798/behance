

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between gap-8">
          
          {/* Logo */}
          <div className="text-2xl font-bold text-black flex-shrink-0 ">
            Béhance
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8 flex-1 ">
            <a
              href="#"
              className="text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              For You
            </a>
            <a
              href="#"
              className="text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              Discover
            </a>
            <a
              href="#"
              className="text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              Livestreams
            </a>
            <a
              href="#"
              className="text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              Hire
            </a>
            <a
              href="#"
              className="text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              Jobs
            </a>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            {/* Log In */}
            <a
              href="#"
              className=" text-gray-700 px-8 py-2 rounded-full bg-blue-100 font-medium text-base hover:text-black transition-colors "
            >
              Log In
            </a>

            {/* Sign Up */}
            <button className="px-5 py-2 bg-blue-600 text-white font-medium text-base rounded-full hover:bg-blue-700 transition-colors">
              Sign Up
            </button>

            {/* Free Trial */}
            <a
              href="#"
              className="flex items-center gap-2 text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              <img src="/cclogo.png" alt="cclogo" />
              Free Trial
            </a>

            {/* Adobe */}
            <a
              href="#"
              className="flex items-center gap-1 text-gray-700 font-medium text-base hover:text-black transition-colors"
            >
              <img src="/adobelogo.png" alt="adobelogo" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
