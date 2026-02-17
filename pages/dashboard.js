import { useState } from 'react'

export default function Dashboard(){
  const [video,setVideo]=useState(null)

  function gerar(){
    setVideo("https://www.w3schools.com/html/mov_bbb.mp4")
  }

  return(
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>Dashboard ClipAuto</h1>
      <button onClick={gerar}>Gerar vídeo</button>
      {video && (
        <div>
          <video src={video} controls width="400"/>
          <br/>
          <a href={video} download>Download vídeo</a>
        </div>
      )}
    </div>
  )
}