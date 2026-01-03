import React from "react";
import Head from "./Head";
import Note from "./Note";
import Foot from "./Foot";
import notes from "../notes";

function createNotes(note){
    return(
        <Note
        key={note.key}
        title={note.title}
        content={note.content} />
    )
}

function App() {
    return(
        <div>
            <Head />
            {notes.map(createNotes)}
            <Foot />
        </div>

    );
}

export default App;