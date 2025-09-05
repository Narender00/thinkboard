import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault(); // get rid of the navigation behaviour

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id)); // get rid of the deleted one
      toast.success("Note deleted successfully");
    } catch (error) {
      console.log("Error in handleDelete", error);
      toast.error("Failed to delete note");
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="group bg-white/95 hover:bg-white rounded-2xl p-6 transition-all duration-300 
      border border-gray-200/60 hover:border-gray-200 hover:shadow-lg hover:scale-[1.02] relative overflow-hidden backdrop-blur-md"
    >
      <div className="relative z-10">
        <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2 group-hover:text-[#0066CC] transition-colors">
          {note.title}
        </h3>
        <p className="text-[#86868B] line-clamp-3 text-base">{note.content}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-[#86868B]">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-3">
            <PenSquareIcon className="size-4 text-[#0066CC] opacity-0 group-hover:opacity-100 transition-opacity" />
            <button
              className="text-[#FF3B30] opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default NoteCard;
