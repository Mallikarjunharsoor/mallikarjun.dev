import React from 'react'
import './Doc.scss'

const Doc = ({ windowsState, setWindowsState }) => {
  return (
    
      <footer className='doc'>
        <div 
        onClick={()=>{setWindowsState(state=>({...state,Github:true}))}} className='icon github'><img src="public/Doc-icons/github.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindowsState(state=>({...state,Notes:true}))}} className='icon notes'><img src="public/Doc-icons/note.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindowsState(state=>({...state,Resume:true}))}} className='icon pdf'><img src="public/Doc-icons/pdf.svg" alt="" /></div>
        <div className='icon calender'><img src="public/Doc-icons/calender.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindowsState(state=>({...state,Spotify:true}))}} className='icon spotify'><img src="public/Doc-icons/spotify.svg" alt="" /></div>
        <div className='icon mail'><img src="public/Doc-icons/mail.svg" alt="" /></div>
        <div className='icon link'><img src="public/Doc-icons/link.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindowsState(state=>({...state,Cli:true}))}} className='icon terminal'><img src="public/Doc-icons/cli.svg" alt="" /></div>

      </footer>
    
  )
}

export default Doc
