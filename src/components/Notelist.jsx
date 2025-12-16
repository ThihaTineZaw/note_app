
const Notelist = ({ formData, deleteNote }) => {
    return (
        <div className="h-96 overflow-y-auto mt-6 px-4 no-scrollbar">
            {formData.map((note, index) => (
                <div key={index} className="bg-white max-w-lg mx-auto mt-2 px-6 py-3 rouned rounded-md shadow-md overflow-hidden">
                    <h3 className="font-bold text-xl mb-2">{note.title}</h3>
                    <p className="text-gray-700 mb-4">{note.description}</p>
                    <span
                        className={`inline-block text-xs px-2 py-1 rounded-full ${note.priority === "Important"
                                ? "bg-red-200 text-red-800"
                                : note.priority === "Regular"
                                    ? "bg-blue-200 text-blue-800"
                                    : "bg-green-200 text-green-800"
                            }`}
                    >{note.priority}</span>
                    <button className="cursor-pointer text-red-500 hover:text-red-700 ml-2" onClick={() => deleteNote(note.id)}>delete</button>
                </div>
            ))}
        </div>
    );
}

export default Notelist;