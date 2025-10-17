import React, { useRef, useState ,useEffect} from 'react'
import NavBar from './NavBar'
import { NavLink } from 'react-router-dom'
import Completed from '../Pages/Completed'
import { useCustome } from '../context/ThemeContext'

const CompletedTask = () => {

    let { theme } = useCustome();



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
                <NavBar day={'completed'} />
            </div>
            <main>
                <div className="documentManager">
                    <div className="header">
                        <h1>todo documents</h1>

                        <div className="navbar">
                            <NavLink to='/task'>today</NavLink>
                            <NavLink to='/task/overdue'>overdue</NavLink>
                            <NavLink to='/task/upcomming'>upcoming</NavLink>
                            <NavLink to='/task/completed'>completed</NavLink>
                        </div>
                    </div>
                    <div className="con">
                        <Completed />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default CompletedTask