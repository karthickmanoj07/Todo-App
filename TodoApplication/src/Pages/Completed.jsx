import React, { useEffect, useState } from 'react'
import TodoList from '../components/TodoList'
import axios from 'axios';

const Completed = () => {
  let [todolist, setTodoList] = useState([]);

  let fetchData = async () => {
    let task = (await axios.get('http://localhost:3000/task')).data;

    setTodoList(task);
  }

  useEffect(() => {
    fetchData();
  }, [todolist]);

  return (
    <div>

      {
        todolist.map((e) => {
          let flag = e.complete;
          return (
            flag && <TodoList key={e.id} title={e.title} des={e.description} date={e.date} comp={e.complete} listId={e.id}></TodoList>
          )
        })
      }
    </div>
  )
}

export default Completed