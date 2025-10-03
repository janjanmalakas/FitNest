import { useContext } from "react";
import { FitContext } from "../contexts/FitContext";

export function useFit(){
    const context = useContext(FitContext)

    if(!context){
        throw new Error('Outside the scope of the Fit Provider')
    }

    return context
}