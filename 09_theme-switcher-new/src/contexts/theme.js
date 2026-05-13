import { createContext, useContext } from "react";

export const ThemeContext= createContext({
    themeMode:"light",
    darkTheme:()=>{},
    lightTheme:()=>{},
})
// createContext ke andar chahe to kuch bhi pass mt KeyboardEvent, chahe variables aur methods pass krlo

export const ThemeProvider= ThemeContext.Provider
// provider ke liye alg file bhi bna skte h like we did in last project, ya fir aise bhi kr skte h

export default function useTheme(){
    return useContext(ThemeContext)
}
// har jgh 2 chije import krni pdti useContext aur ThemeContext, humne uska ek alg custom hook bna diya taki ab hum 1 hi chij import kre