import React, { useState } from 'react'
import axios from "axios"

const AddTask = (props) => {
     let {close,setFun} = props;

     const today = new Date().toISOString().split("T")[0];

     let [title,setTitle] = useState("");
     let [description,setDescription] = useState("");
     let [date,setDate] = useState(today);
     let [priority,setPriorty] = useState("");

     let storeData=async(e)=>{
        e.preventDefault();
        // console.log(`title:${title}`);
        // console.log(`description:${description}`);
        // console.log(`date:${date}`);
        // console.log(`priority:${priority}`);

        let taskData = {
            title,description,date,priority,complete:false
        }

        await axios.post('http://localhost:3000/task',taskData);

        // setDate("");
        // setDescription("");
        // setDate("");
        // setPriorty("");

        setFun(!close)
     }

  return (
    <div className='taskmanager'>
        <form action="" onSubmit={storeData}>
            <label htmlFor="title">Task Title</label>
            <input type="text" placeholder='Enter title' required  id='title' value={title} onChange={(e)=>{setTitle(e.target.value)}}/><br />

            <label htmlFor="des">Task Description</label>
            <input type="text" placeholder='enter description' id='des' value={description} onChange={(e)=>{setDescription(e.target.value)}}/><br />

            <label htmlFor="date">Due Date</label>
            <input type="date" id='date' value={date} onChange={(e)=>{setDate(e.target.value)}}/><br />

            <label htmlFor="priority">Priority</label>
            <select name="" id="priority" onChange={(e)=>setPriorty(e.target.value)}>
                <option></option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select><br />

            <input type="submit" value="Add" className='btn' />
            <input type="button" value="cancel" className='btn' onClick={()=>{setFun(!close)}}/>

        </form>
    </div>
  )
}

export default AddTask