import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPaste, updateToPaste } from "../redux/PasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) dispatch(updateToPaste(paste));
    else dispatch(addToPaste(paste));

    setTitle("");
    setValue("");
    setSearchParams({});
  }


  return (
    <div className=" rounded-2xl min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex justify-center items-start py-12 px-6">
  <div className="w-[80%] mx-auto bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8">

        
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          📝 {pasteId ? "Edit Your Paste" : "Create New Paste"}
        </h1>

        <div className="flex gap-4 flex-col sm:flex-row">
          <input
            type="text"
            className="flex-1 bg-gray-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter Title Here..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            onClick={createPaste}
            className="bg-indigo-600 hover:bg-indigo-700 transition-all px-6 py-3 rounded-xl text-black font-semibold shadow-lg hover:shadow-indigo-500/40"
          >
            {pasteId ? "Update Paste" : "Create Paste"}
          </button>
        </div>

        <div className="mt-7">
          <textarea
            className="w-full bg-gray-800 text-white rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[400px]"
            placeholder="Enter Content Here..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default Home;
