import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const host = 'http://localhost:4000'
    const noteInitials = [];
    const [note, setNote] = useState(noteInitials)

    // get notes
    const getNote = async () => {

        const response = await fetch(`${host}/api/note/fetchnote`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            }
        });
        const json = await response.json()
        console.log(json)
        setNote(json)
    }

    // add note
    const addNote = async (title, description, tag) => {

        const response = await fetch(`${host}/api/note/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
            body: JSON.stringify({ title, description, tag }),
        });
        const json = await response.json();
        console.log(json)

        const newNote =
        {
            "_id": "688780ec17d2ff0db992bf78",
            "user": "6887800317d2ff0db992bf72",
            title,
            description,
            tag,
            "date": "2025-07-26T07:10:28.845Z",
            "__v": 0
        };
        setNote([...note, newNote]);
    }

    // delete note
    const deleteNote = async (id) => {
         const response = await fetch(`${host}/api/note/delete/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
        });
        const json = response.json();
        console.log(json)

        console.log("Deleting note" + id);
        const nNote = note.filter((note) => { return note._id !== id })
        setNote(nNote)
    }

    // edit note
    const editNote = async (id, title, description, tag) => {

        const response = await fetch(`${host}/api/note/updatenote/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem('token')
            },
            body: JSON.stringify({ title, description, tag }),
        });
        const json = response.json();
        console.log(json)

        let newNotes = JSON.parse(JSON.stringify(note))
        for (let index = 0; index < newNotes.length; index++) {
        const element = newNotes[index];

        if (element._id === id) {
            newNotes[index].title = title;
            newNotes[index].description = description;
            newNotes[index].tag = tag;
            break;
        }
    }
    console.log(id, note);
    setNote(newNotes);
}
    return (
        <NoteContext.Provider value={{ note, setNote, addNote, deleteNote, editNote, getNote }}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;