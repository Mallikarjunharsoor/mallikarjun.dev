import React from 'react'
import "./app.scss"
import Doc from "./components/Doc"
import  Nav  from "./components/Nav"
import  Github  from "./components/windows/Github";
import Notes from "./components/windows/Notes";
import  Resume  from "./components/windows/Resume";
import Spotify from "./components/windows/Spotify";
import  Cli  from "./components/windows/Cli";
import { useState } from 'react';

const App = () => {
  const [windows, setWindows] = useState({
    Github: false,
    Notes: false,
    Resume: false,
    Spotify: false,
    Cli: false
  });
  return (
    <main>
      <Nav/>
      <Doc windowsState={windows} setWindowsState={setWindows}/>
      {windows.Github && <Github windowName="Github" windowsState={windows} setWindowsState={setWindows}/>}
      {windows.Notes && <Notes windowName="Notes" windowsState={windows} setWindowsState={setWindows}/>}
      {windows.Resume && <Resume windowName="Resume" windowsState={windows} setWindowsState={setWindows}/>}
      {windows.Spotify && <Spotify windowName="Spotify" windowsState={windows} setWindowsState={setWindows}/>}
      {windows.Cli && <Cli windowName="Cli" windowsState={windows} setWindowsState={setWindows}/>}
    </main>
  )
}

export default App
