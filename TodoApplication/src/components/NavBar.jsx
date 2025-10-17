import React from 'react'
import { useNavigate } from 'react-router-dom'

const NavBar = (props) => {
    let homeNavigate = useNavigate();
    let taskNavigate = useNavigate();
    let settingNavigate = useNavigate();
    return (
        <nav>
            <div className='div'>
                
                {(props.day)? <h1>{props.day}</h1> : <div className="logo"><h3>todo application</h3></div>}

                <div className="navigations">
                    <div onClick={() => { homeNavigate('/') }}><p>🏠 Home</p></div>
                    <div onClick={() => { taskNavigate('/task') }}><p>📝 Documents</p></div>
                    <div onClick={() => { settingNavigate('/settings') }}><p>⚙️ Settings</p></div>
                </div>


            </div>
                <div className="priority-box">
                    <li>🔴 high</li>
                    <li>🟢 low</li>
                    <li>🟡 medium</li>
                </div>
        </nav>
    )
}

export default NavBar