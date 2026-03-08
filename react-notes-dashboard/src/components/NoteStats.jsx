import React, { useMemo } from 'react';
import { useNotes } from '../context/NotesContext';

const NoteStats = () => {
    const { notes } = useNotes();

    const totalNotes = useMemo(() => {
        console.log('Calculating total notes...');
        return notes.length;
    }, [notes]);

    return (
        <div className="stats-container">
            <p>Total Notes: <strong>{totalNotes}</strong></p>
        </div>
    );
};

export default NoteStats;
