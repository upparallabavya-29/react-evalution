import React, { createContext, useState, useEffect, useContext } from 'react';

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes-dashboard-data');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  // Persist notes to localStorage whenever the notes list changes
  useEffect(() => {
    localStorage.setItem('notes-dashboard-data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    if (!text.trim()) return;
    const newNote = {
      id: Date.now(),
      text,
      createdAt: new Date().toISOString(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter(note => note.id !== id));
    if (selectedNoteId === id) setSelectedNoteId(null);
  };

  return (
    <NotesContext.Provider value={{ 
      notes, 
      addNote, 
      deleteNote, 
      selectedNoteId, 
      setSelectedNoteId 
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
