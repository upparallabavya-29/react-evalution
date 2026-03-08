import React, { useState, useRef, useEffect } from 'react';
import { useNotes } from '../context/NotesContext';

const NoteInput = () => {
    const [text, setText] = useState('');
    const inputRef = useRef(null);
    const { addNote } = useNotes();

    // Automatically focus the input field when the page loads
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            addNote(text);
            setText('');
            inputRef.current.focus();
        }
    };

    return (
        <section className="note-input-container">
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    ref={inputRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a new note..."
                    className="note-input"
                />
                <button type="submit" className="add-button">
                    Add Note
                </button>
            </form>
        </section>
    );
};

export default NoteInput;
