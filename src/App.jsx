import React, {useMemo, useEffect} from 'react'
import {io} from 'socket.io-client'
import Bar from './Barchart'

const App = () => {

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const socket = useMemo(()=>
    io("http://localhost:5000")
  ) 

  useEffect(()=>{
    socket.on("connect", ()=>{
      console.log("Connected:", socket.id)
    })

socket.on("connect_error", ()=>{
  setTimeout(()=> socket.connect(),5000)
  })


return()=>{
  socket.off("connect", ()=>
  console.log("Connected:"));
  socket.off("disconnect", ()=>
  console.log("connected:"));
}

},[socket])



  return (
    <div>
<h1>Clinton's Real Time Voting App</h1>
<Bar socket={socket}/>
    </div>
  )
}
export default App