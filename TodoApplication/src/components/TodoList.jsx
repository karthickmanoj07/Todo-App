import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'

const TodoList = (props) => {
    let { title, des, date, comp, listId } = props;

    let boxRef = useRef();

    let changeFun = async (id) => {
        // console.log(id);

        let updateTask = (await axios.get(`http://localhost:3000/task/${id}`)).data;

        updateTask.complete = !comp;

        let newData = updateTask;

        await axios.put(`http://localhost:3000/task/${id}`,newData);
    }

    let deleteFun = async (id) => {
        await axios.delete(`http://localhost:3000/task/${id}`);
    }

    let priorityColor = async (id) => {
        let currentData = (await axios.get(`http://localhost:3000/task/${id}`)).data;

        let priority = currentData.priority;

        if(priority=="high"){
            boxRef.current.classList.add("high")
        }
        else if(priority=='medium'){
             boxRef.current.classList.add("medium")
        }
        else if(priority=='low'){
            boxRef.current.classList.add("low")
        }

        // console.log(boxRef.current);
    }

    useEffect(()=>{
        priorityColor(listId);
    },[])



    return (
        <div className="taskList" ref={boxRef}>
            <div className="taskCont">
                <h2>title: <span>{title}</span></h2>
                <dl>
                    <dt><h2>description:</h2></dt>
                    <dd>{des}</dd>
                </dl>
                <h2>date: <span>{date}</span></h2>
                <div className="checkBox">
                    <input type="checkbox" id="complete" value={comp} onClick={() => changeFun(listId)} className={comp ? "tickBox" : "unTickBox"} /><label htmlFor="complete">Completed</label>
                </div>
                <button className="del btn-red" onClick={() => deleteFun(listId)}>
                    delete
                </button>
            </div>
        </div>
    )
}

export default TodoList