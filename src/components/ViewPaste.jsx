import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router'

const ViewPaste = () => {

  const {id} = useParams();
  const allPastes = useSelector((state)=> state.paste.pastes);
  const paste = allPastes.find((p) =>(p._id === id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex justify-center items-start py-12 px-6">

  <div className="w-[80%] mx-auto bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8">


        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          👁️ View Paste
        </h1>

        <div className="flex place-content-between flex-row gap-7">
          <input
            type="text"
            className="w-full bg-gray-800 text-gray-300 rounded-xl px-4 py-3 mt-2 focus:outline-none cursor-not-allowed border border-gray-700"
            placeholder="Enter Title Here..."
            value={paste?.title}
            disabled
          />
        </div>

        <div className="mt-8">
          <textarea
            className="rounded-xl w-full bg-gray-800 text-gray-300 border border-gray-700 p-4 min-h-[450px] focus:outline-none cursor-not-allowed"
            value={paste?.content}
            placeholder="Enter Content Here..."
            rows={20}
            disabled
          ></textarea>
        </div>

        <p className="text-gray-400 text-sm mt-4 text-right">
          {paste?.createdAt ? new Date(paste.createdAt).toLocaleString() : ""}
        </p>
      </div>
    </div>
  )
}

export default ViewPaste
