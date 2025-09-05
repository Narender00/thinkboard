import { Link } from "react-router";
import { PlusIcon, BrainCircuitIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-6xl py-4 px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <BrainCircuitIcon className="size-7 text-[#06c] group-hover:text-[#007AFF] transition-colors duration-200" />
            <h1 className="text-2xl font-semibold text-[#1D1D1F] font-sf-pro tracking-tight group-hover:text-[#06c] transition-colors duration-200">
              ThinkBoard
            </h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link 
              to={"/create"} 
              className="px-4 py-2 bg-[#0066CC] hover:bg-[#0077ED] text-white rounded-full font-medium transition-all duration-300 flex items-center gap-2 hover:scale-105"
            >
              <PlusIcon className="size-5" />
              <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
