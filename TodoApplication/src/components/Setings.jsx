import React, { useEffect, useRef, useState } from 'react'
import NavBar from './NavBar'
import { useCustome } from '../context/ThemeContext';
import axios from 'axios';

const Setings = () => {

    let { colorFun } = useCustome();


    let outer = useRef();


    let changeTheme= async(id)=>{

        // console.log(color);
        

        let coloreTheme = (await axios.get(`http://localhost:3000/theme/${id}`)).data

        // console.log(coloreTheme.red);

        colorFun(coloreTheme.red);

        !undefined && outer.current.classList.remove(outer.current.classList[1]);


       if (id=="1") {
         outer.current.classList.add(coloreTheme.red);
       }
       else if(id == "2"){
         outer.current.classList.add(coloreTheme.blue);
       }
       else if(id == "3"){
         outer.current.classList.add(coloreTheme.green);
       }
       else if(id == "4"){
         outer.current.classList.add(coloreTheme.yellow);
       }
       else if(id == "5"){
         outer.current.classList.add(coloreTheme.white);
       }
       else if(id == "6"){
         outer.current.classList.add(coloreTheme.black);
       }
        
    }


    // var changeTheme = (color) => {

    //     colorFun(color);

        // console.log(outer.current.classList[1]);

        // !undefined && outer.current.classList.remove(outer.current.classList[1]);


        // outer.current.classList.add(`outer${color}`);


    // }

    // var changesTheme=()=> {
    //     outer.current.classList.add(`outer${theme}`);   
    // }

    // useEffect(() => {
    //     changesTheme()
    // }, [theme])

    return (
        <div className="outer" ref={outer}>
            <div className="sideBar">
                <NavBar />
            </div>
            <main>
                <div className="content">
                    <h1>change theme</h1>

                    <div className="colorbox">
                        <button className='btn-red' onClick={() => changeTheme('1')}>red</button>
                        <button className='btn-blue' onClick={() => changeTheme('2')}>blue</button>
                        <button className='btn-green' onClick={() => changeTheme('3')}>green</button>
                        <button className='btn-yellow' onClick={() => changeTheme('4')}>yellow</button>
                        <button className='btn-white' onClick={() => changeTheme('5')}>light</button>
                        <button className='btn-black' onClick={() => changeTheme('6')}>dark</button>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Setings