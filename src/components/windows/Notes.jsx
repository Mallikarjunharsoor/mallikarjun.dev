import React, { useEffect, useState } from 'react'
import  Markdown  from "react-markdown";
import  Window  from "./Window";
import "./Notes.scss";
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const Notes = ({ windowName, windowsState, setWindowsState }) => {
    const [markdown, setMarkdown] = useState(null)
    useEffect(()=>{
        fetch("/Notes.txt")
        .then(res=>res.text())
        .then(text=>setMarkdown(text))
    },[]);
  return (
    <Window height="60vh" width="50vw" windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState}>
        <div className='notes-window'>
            {markdown?<SyntaxHighlighter style={atelierDuneDark} language='typescript'>{markdown}</SyntaxHighlighter>:<p>Loading...</p>}
        </div>
    </Window>
  )
}

export default Notes
