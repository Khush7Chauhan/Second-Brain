import { useState, type ReactElement } from "react";

interface buttonProps { 
    variant : "primary" | "secondary";
    size : "sm" | "md" | "lg"; 
    text : string;
    starticon? : ReactElement;
    endIcon? : ReactElement;
    onClick : ()=>Promise<void> | void;
}

const variants = {
    primary : "bg-[#5046e4] text-white",
    secondary : "bg-[#e0e7ff] text-[#453eaf]"

}