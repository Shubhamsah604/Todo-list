import { useContext, useEffect, useRef, useState } from 'react'
import noteContext from '../context/noteContext';
import Noteitem from './Noteitem';
import AddNote from './AddNote';
import { useNavigate } from 'react-router-dom';
import './Note.css';

const Note = (props) => {
  const context = useContext(noteContext);
  const navigate = useNavigate();
  const { note, getNote, editNote} = context;
  useEffect(() => {
    const token = localStorage.getItem("token");
      if (token && token !== "undefined" && token !== ""){
          getNote()
    }
    else{
      navigate("/login")
    }
 // eslint-disable-next-line
  }, [getNote, navigate]);

  const ref = useRef(null)
  const refClose = useRef(null)
    const [notes, setNotes] = useState({ id:"", etitle: "", edescription: "", etag: "" });

  const updateNote = (currentNote) => { 
    ref.current.click();
    setNotes({id:currentNote._id, etitle:currentNote.title, edescription:currentNote.description, etag:currentNote.tag });
  }
  
   const handleSubmit = (e) => {
    console.log("updating note", note);
     refClose.current.click();
    editNote(notes.id, notes.etitle, notes.edescription, notes.etag);
    props.showAlert("Updated Successfully", "success");
    }

    const onChange = (e) => {
        setNotes({ ...notes, [e.target.name]: e.target.value });
    }
  return (
    <>
      <AddNote showAlert={props.showAlert}/>
      <button ref={ref}  type="button" className="btn btn-primary d-none" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Launch demo modal
      </button>
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Edit note</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form className='my-3'>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Title</label>
                  <input type="text" className="form-control" id="etitle" name='etitle' value={notes.etitle} aria-describedby="emailHelp" onChange={onChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description</label>
                  <input type="text" className="form-control" id="edescription" name="edescription" value={notes.edescription} onChange={onChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="tag" className="form-label">Tag</label>
                  <input type="text" className="form-control" id="etag" name="etag" value={notes.etag} onChange={onChange} />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button ref={refClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button disabled={notes.etitle.length<5 || notes.edescription.length<5} type="button" className="btn btn-primary" onClick={handleSubmit}>Update note</button>
            </div>
          </div>
        </div>
      </div>
      <div className='row my-2 '>
        <h3>My Notes</h3>
        <div className='container mx-2'>
        {note.length===0 && 'No notes to display'}
        </div>
        {note.map((note) => { 
          return <Noteitem key={note._id} updateNote={updateNote} showAlert={props.showAlert} note={note}/>
        })}
      </div>
    </>
  )
}

export default Note
