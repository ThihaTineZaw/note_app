import { useState } from "react";


const Note = ({ appname, data, setData }) => {
    const [formData, setFormData] = useState({
        title: "",
        priority: "Regular",
        description: ""
    });

    const [showForm, setShowForm] = useState(false);
    let newNote = {};
    const handleTitle = (e) => {
        setFormData(
            {
                ...formData,
                title: e.target.value
            }
        )
    }
    const handlePriority = (e) => {
        setFormData(
            {
                ...formData,
                priority: e.target.value
            }
        )
    }

    const handleDescription = (e) => {
        setFormData(
            {
                ...formData,
                description: e.target.value
            }
        )
    }

    const saveNote = (e) => {
        e.preventDefault();
        newNote = { id: new Date().getTime(), ...formData }
        if (formData.title !== "" && formData.description !== "") {
            setData([newNote, ...data]);
            setFormData({
                title: "",
                priority: "Regular",
                description: ""
            })
        }
    }

    return (
        <div>
            <div
                className="bg-white max-w-lg mx-auto my-6 px-6 py-6 rouned rounded-md shadow-md overflow-hidden text-center ">
             <button onClick={()=>setShowForm(!showForm)} className="w-full bg-emerald-200  px-2 py-2 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-emerald-300 mb-4">
              {showForm ? "Hide Form 📝" : "Add Note ✍️"}

                </button>

                {showForm && (
                      <form onSubmit={saveNote}>
                    <h2 className="font-semibold text-2xl">{appname}</h2>
                    <div>
                        <div className="text-start mt-4">
                            <label htmlFor="title">Title</label>
                            <input type="text" value={formData.title} onChange={handleTitle} placeholder="Write the title" className="w-full py-3 px-2 font-bold transition-all  duration-300 focus:py-2 focus:outline-none border-b-2 border-gray-300 rounded-lg" />
                        </div>

                        <div>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handlePriority}
                                className="w-full my-5 py-3 px-2"
                            >
                                <option value="Important">🔴 Important</option>
                                <option value="Regular">🔵 Regular</option>
                                <option value="Trivial">🟢 Trivial</option>
                            </select>
                        </div>
                        <div className="text-start">
                            <label htmlFor="description">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleDescription} placeholder="Write the description" rows={5} className="w-full py-3 px-2 resize-none overflow-y-auto font-bold transition-all  duration-300 focus:py-2 focus:outline-none border-b-2 border-gray-300 rounded-lg"></textarea>
                        </div>

                        <button className='w-full bg-emerald-200 py-2 rounded-lg mt-5 font-semibold text-lg transition-all duration-300 hover:bg-emerald-300'>Save !!</button>
                    </div>
                </form>
                )}
            </div>

        </div>
    );
}

export default Note;