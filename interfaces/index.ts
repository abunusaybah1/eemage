import React from "react";

export interface ButtonProps {
    action: () => void;
    content: string;
    className?: string;
    disabled:boolean;
}


export interface InputProps {
    type: string;
    value: string;
    placeholder?: string;
    onChange: (e: React.ChangeEvent) => void;
}
