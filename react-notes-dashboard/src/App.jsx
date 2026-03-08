import React from 'react';
import { NotesProvider } from './context/NotesContext.jsx';
import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';
import NoteStats from './components/NoteStats';
import './App.css';

function App() {
  return (
    <NotesProvider>
      <div className="app-container">
        <header>
          <h1>Notes Dashboard</h1>
          <p>Manage your thoughts with ease</p>
        </header>

        <main className="dashboard-layout">
          <NoteStats />
          <NoteInput />
          <NoteList />
        </main>
      </div>
    </NotesProvider>
  );
}

export default App;
