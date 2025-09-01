import React from "react";
import ButtonSvg from 'src/assets/assets/svg/ButtonSvg.jsx'

const Button = ({className, href, onClick, children, px, white}) => {
    
    const classes = `button relative inline-flex items-center justify-center h-11 transition-colors hover:text-purple-400 ${px || 'px-7'} ${white ? 'text-[#0E0C15]' : 'text-[#FFFFFF]'} ${className || '' }`;
    const spanClasses = 'relative z-10'
    
    const renderButton = () => (
        <button className={classes} onClick={onClick}>
            <span className={spanClasses}>{children}</span>
            {ButtonSvg(white)}
        </button>
    )

    const renderLink = () => (
        <a href={href} className={classes}>
            <span className={spanClasses}> {children} </span>
            {ButtonSvg(white)}
        </a>
    )

    return href ? renderLink() : renderButton()
}

export default Button;


//we will understand how to use this button as a reusable component
//we are acepting the props(properties) that we have mention in app.jsx
//once we accept att these values then we can render the button


//const classes is reusable

//what if we dont want to render this button, we just want to render a link . for that we can create a function
//renderLink, iske andr instead of button we are using anchor tag(yane link ) bas.

//this is how we created reusable components

//In React, children is whatever you put between the opening and closing tags of your component.
//inside app.jsx ---- <Button className="mt-20">Something</Button> | something is children here