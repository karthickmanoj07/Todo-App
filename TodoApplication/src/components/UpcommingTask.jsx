import React, { useRef, useState ,useEffect} from 'react'
import NavBar from './NavBar'
import { NavLink} from 'react-router-dom'
import UpComming from '../Pages/UpComming'
import { useCustome } from '../context/ThemeContext'

const UpcommingTask = () => {

    let { theme } = useCustome();

    let outer = useRef();
    let navUrl = useRef();

    let changeTheme = () => {
        outer.current.classList.add(`outer${theme}`);
    }

    useEffect(() => {
        changeTheme();
    }, [theme])

    return (
        <div className="outer" ref={outer}>
            <div className="sideBar">
                <NavBar day={'upcomming'} />
            </div>
            <main>
                <div className="documentManager">
                    <div className="header">
                        <h1>todo documents</h1>

                        <div className="navbar">
                            <NavLink to='/task' ref={navUrl}>today</NavLink>
                            <NavLink to='/task/overdue'>overdue</NavLink>
                            <NavLink to='/task/upcomming'>upcoming</NavLink>
                            <NavLink to='/task/completed'>completed</NavLink>
                        </div>
                    </div>
                    <div className="con">
                        <UpComming />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default UpcommingTask