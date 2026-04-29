import React from 'react'
import  Window  from "./Window";
import GithubData from "../../assets/Github.json"
import "./Github.scss"

const Github = ( { windowName, windowsState, setWindowsState } ) => {
    const GitCard=({Data = {id:1,image:"",title:"",description:"",tags:[],repolink:"",demolink:""}})=>{
        return(
            <div className='card'>
                <img src={Data.image} alt="" />
                <h2>{Data.title}</h2>
                <p className='description'>{Data.description}</p>
                <div className='tags'>
                    {Data.tags.map(tag=><p className='tag'>{tag}</p>)}
                </div>
                <div className='urls'>
                    <a href={Data.repolink} target="_blank" rel="noopener noreferrer">
                        View Repository
                    </a>
                    <a href={Data.demolink} target="_blank" rel="noopener noreferrer">
                        View Demo
                    </a>
                </div>
            </div>
        )
    }
  return (
    <div>
      <Window height="80vh" width="70vw" windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState}>
        <div className='cards'>
            {GithubData.map((project)=>{
                return <GitCard Data={project} />
            })}
        </div>
      </Window>
    </div>
  )
}

export default Github
