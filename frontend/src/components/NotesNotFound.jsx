import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 space-y-8 max-w-md mx-auto text-center">
      <div className="bg-[#0066CC]/10 rounded-full p-8 animate-bounce-slow">
        <NotebookIcon className="size-12 text-[#0066CC]" />
      </div>
      <h3 className="text-3xl font-semibold text-[#1D1D1F]">No notes yet</h3>
      <p className="text-[#86868B] text-lg leading-relaxed">
        Ready to organize your thoughts? Create your first note to get started on your journey.
      </p>
      <Link 
        to="/create" 
        className="px-6 py-3 bg-[#0066CC] hover:bg-[#0077ED] text-white rounded-full 
        font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
      >
        Create Your First Note
      </Link>
    </div>
  );
};
export default NotesNotFound;
