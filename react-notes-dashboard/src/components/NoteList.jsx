import React from 'react';
import { useNotes } from '../context/NotesContext';

const NoteList = () => {
    const { notes, selectedNoteId, setSelectedNoteId, deleteNote } = useNotes();

    if (notes.length === 0) {
        return <p className="empty-message">No notes added yet. Add your first note above!</p>;
    }

    return (
        <ul className="note-list">
            {notes.map((note) => (
                <li
                    key={note.id}
                    className={`note-item ${selectedNoteId === note.id ? 'highlighted' : ''}`}
                    onClick={() => setSelectedNoteId(note.id)}
                >
                    <div className="note-content">
                        <p className="note-text">{note.text}</p>
                        <span className="note-date">
                            {new Date(note.createdAt).toLocaleTimeString()}
                        </span>
                    </div>
                    <button
                        className="delete-button"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteNote(note.id);
                        }}
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default NoteList;
