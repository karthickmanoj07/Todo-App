import React, { useEffect, useRef, useState } from 'react'
import TodoList from '../components/TodoList'
import axios from 'axios';

const Today = () => {

    let [todolist, setTodoList] = useState([]);

    let showTask = (todolists) => {
        const today = new Date().toISOString().split("T")[0];

        return {
            Today: todolists.filter(list => list.date === today)
            // Upcoming: todolists.filter(list => list.dueDate > today && !list.completed),
            // Overdue: todolists.filter(list => list.dueDate < today && !list.completed),
            // Completed: todolists.filter(list => list.completed)
        }
    }

    let fetchData = async () => {
        let task = (await axios.get('http://localhost:3000/task')).data;

        setTodoList(task);

    }
    let categorized = [];
    categorized = showTask(todolist)
    // console.log(categorized);


    useEffect(() => {
        fetchData();
    }, [todolist]);






    return (
        <div>
            {
                categorized &&
                Object.values(categorized).map((e) => {
                    return (
                        e.map((ele) => {
                            let flag = ele.complete;
                            return (
                                !flag && <TodoList key={ele.id} title={ele.title} des={ele.description} date={ele.date} comp={ele.complete} listId={ele.id} ></TodoList>
                            )
                        })
                    )
                })

            }

        </div>
    )
}

export default Today