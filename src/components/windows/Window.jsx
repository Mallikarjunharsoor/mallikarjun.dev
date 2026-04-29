import { Rnd } from "react-rnd";
import React, { Children } from 'react'
import './Window.scss';

const Window = ({children, height="40vh", width="40vw", windowName, windowsState, setWindowsState}) => {
  return (
    <Rnd className="rnd"
        default={{height: height, width: width, x: 300, y: 200}} >
        <div className="window">
            <div className="nav">
                <div className="dots">
                    <div className="dot red" onClick={()=>{setWindowsState(state=>({...state,[windowName]:false}))}}></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>
                <div><p>Mallikarjun-{windowName} -zsh</p></div>
            </div>
            <div className="main-content">
                {children}
            </div>

        </div>
    </Rnd>
  )
}

export default Window
