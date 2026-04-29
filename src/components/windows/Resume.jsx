import React from 'react'
import  Window  from "./Window";
import './Resume.scss'

const Resume = ({ windowName, windowsState, setWindowsState }) => {
  return (
    <div>
        <Window height="80vh" width="70vw" windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState}>
    <div className='resume'>
        <iframe title="Resume" src="public/Mallikarjun_H.pdf" width="100%" height="100%"></iframe>
      
    </div>
    </Window>
    </div>
  )
}

export default Resume
