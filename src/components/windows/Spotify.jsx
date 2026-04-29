import React from 'react'
import  Window  from "./Window";
import './Spotify.scss'

const Spotify = ({ windowName, windowsState, setWindowsState }) => {
  return (
    <div>
      <Window height="60vh" width="50vw" windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState}>
        <div className='spotify'>
            <iframe data-testid="embed-iframe" style={{borderRadius: '12px'}} src="https://open.spotify.com/embed/playlist/2OpHqmLyvZfiVuOcP2KZqn?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowFullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
      </Window>

    </div>
  )
}

export default Spotify
