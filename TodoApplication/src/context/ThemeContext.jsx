import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

let themeContext = createContext();

let ThemeProvider = ({ children }) => {

    let [color,setColor] = useState();

    let [theme,setTheme] = useState("");

    let colorFun = (color)=>{
        setTheme(color);
    }

    let fetchColor =async()=>{
        let colorList = (await axios.get('http://localhost:3000/theme')).data;

        // console.log(colorList);
        

        setColor(colorList);
        
    }

    // if (color!=null) {
    //     console.log(color);
        
    // }
    

    useEffect(()=>{
        fetchColor();
    },[]);
    

    return (
        <themeContext.Provider value={{ theme,setTheme,colorFun,color}}>

            {children}

        </themeContext.Provider>
    )
}

export let useCustome = () => {
    return useContext(themeContext);
}

export default ThemeProvider