import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPaste } from "../redux/PasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Paste = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleClick(pasteId) {
    dispatch(removeFromPaste(pasteId));
    toast.success("Deleted!");
  }

  function handleCopy(text) {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  }

  
const sharePaste = (id) => {
  const url = `${window.location.origin}/pastes/${id}`;
  if (navigator.share) {
    navigator.share({
      title: "My Paste",
      text: "Check this paste",
      url
    });
  } else {
    navigator.clipboard.writeText(url);
    alert("Link Copied!");
  }
};

  return (
    <div className=" rounded-2xl min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black px-6 py-10">
      <h1 className="text-white text-3xl font-bold mb-6 text-center">
        📂 Your Saved Pastes
      </h1>

      <input
        type="text"
        className="w-full max-w-2xl mx-auto block bg-gray-800 text-white rounded-xl px-4 py-3 mb-8 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="🔍 Search Your Paste..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste?._id}
              className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-indigo-500/30 transition-all"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold text-white">
                  {paste?.title}
                </h2>
                <span className="text-gray-400 text-sm">
                  {new Date(paste?.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-gray-300 bg-gray-800 rounded-lg p-3 max-h-40 overflow-y-auto">
                {paste?.content}
              </p>

              <div className="flex flex-wrap gap-3 mt-4">
                <Link to={`/?pasteId=${paste?._id}`}>
                  <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-black">
                    ✏️ Edit
                  </button>
                </Link>

                <Link to={`/pastes/${paste?._id}`}>
                  <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-black">
                    👁️ View
                  </button>
                </Link>

                <button
                  onClick={() => handleClick(paste._id)}
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-black"
                >
                  🗑️ Delete
                </button>

                <button
                  onClick={() => handleCopy(paste?.content)}
                  className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-black"
                >
                  📋 Copy
                </button>

                <button
                  onClick={() => sharePaste(paste?._id)}
                  className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-black"
                >
                  🔗 Share
                </button>
              </div>
            </div>
          ))
        ) : (
          <h2 className="text-gray-400 text-center text-xl mt-10">
            No Pastes Found 😔
          </h2>
        )}
      </div>
    </div>
  );
};

export default Paste;
