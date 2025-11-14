import React from 'react'
import { BarChart } from "@mui/x-charts/BarChart";


const Bar = ({socket}) => {
 const [DT, setData] = React.useState([])
    
React.useEffect(()=>{

    socket.on("update", (frameworks)=>{
    const newData = []
    for (const key in frameworks) {
        // eslint-disable-next-line no-prototype-builtins
        if(frameworks.hasOwnProperty(key)){

        // eslint-disable-next-line no-unused-vars
        const {votes, labels}  = frameworks[key];
        newData.push(votes)
    }

    }
    setData(newData);
    console.log(newData)
    
    })


}, [socket])


const updateVote= (id)=>{
    socket.emit('vote', id);
}



  return (
    <div>
        <h4>Most popular backend frameworks 2025</h4>
        <div className='bar'>
            <BarChart width={800} height={350}
            series={[{
                data: DT.length>0?
                DT : [0,0,0,0,0],
                id: 'uvId',
                label:'Votes'
            }]}
            
            xAxis={[{
                data:['Django', 'Flask', 'FastAPI', 'Pyramid', 'Tornado'],
                scaleType: 'band'
            }]}
            />
        </div>

<h3><u>Cast Vote</u></h3>
<div className='btn'>
    <button className='myButton'
    onClick={()=>updateVote(0)}>Django</button>
    <button className='myButton'
    onClick={()=>updateVote(1)}>Flask</button>
    <button className='myButton'
    onClick={()=>updateVote(2)}>FastAPI</button>
    <button className='myButton'
    onClick={()=>updateVote(3)}>Pyramid</button>
    <button className='myButton'
    onClick={()=>updateVote(4)}>Tornado</button>


</div>

    </div>
  )
}

export default Bar