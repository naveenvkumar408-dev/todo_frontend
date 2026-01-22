import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext()

const ThemeProvider = (props) =>{

    const [theme,setTheme] = useState("light");

    useEffect(()=>{
        const savedTheme = localStorage.getItem("theme")
        if (savedTheme) setTheme(savedTheme);
    },[]);

    useEffect(()=>{
        localStorage.setItem("theme",theme)
        document.body.className = theme;
    }, [theme])

    const toggleTheme = () =>{
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };

    const value = {
        theme,toggleTheme
    }

    return(
        <ThemeContext.Provider value={value}>
            {props.children}
        </ThemeContext.Provider>
    )

}

export default ThemeProvider