import React, { useState, useRef,useEffect } from 'react'
import NavBar from './NavBar'
import AddPopUp from '../portal/AddPopUp';
import { useCustome } from '../context/ThemeContext';

const Home = () => {
    let [open, setOpen] = useState(false);

    let { theme} = useCustome();

    let outer = useRef();


    let changeTheme = () => {
        outer.current.classList.add(`outer${theme}`);
    }

    useEffect(() => {
        changeTheme();
    }, [theme])

    return (
        <div className="outer" ref={outer}>
            <div className="sideBar">
                <NavBar />
            </div>
            <main>
                <div className="content">
                    <h1>welcome to Todo application</h1>
                    <p>stay organized,stay productive. plan your day, manage deadlines, and track progress effortlessly. create, update, and complete tasks-all in one place.</p>
                    <button onClick={() => setOpen(true)}>create task</button>
                    {
                        open && <AddPopUp close={open} setFun={setOpen} />
                    }
                </div>
            </main>
        </div>
    )
}
export default Home