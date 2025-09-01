'use client'

import { PropsWithChildren } from "react"

type variants = 'blue' | 'yellow' | 'outlined' | 'rounded' | 'form-submit'

type ButtonProps = PropsWithChildren<{
    variant?: variants,
    className?: string,
    onClick?: ()=> void
}>


export default function Button({children, variant ='blue', className, onClick}: ButtonProps) {

    const yellow = 'rounded-sm px-7 py-2.5 bg-[var(--yellow-primary)] text-white'
    const blue = 'rounded-sm px-7 py-2.5 bg-[var(--blue)] text-white'
    const form = 'rounded-none px-5 py-2.5 bg-[var(--blue)] text-white'
    const outlined = 'rounded-sm border-2 px-7 py-2 border-white text-white bg-transparent'
    const rounded = 'rounded-full px-7 py-2.5 font-semibold bg-[var(--blue)] text-white'

    return (
        <button className={`text-sm ${variant === 'yellow' && yellow} ${variant === 'form-submit' && form} ${variant === "blue" && blue} ${variant === "outlined" && outlined} ${variant === "rounded" && rounded} ${className}`} onClick={onClick}>
            {children}
        </button>
    )
}