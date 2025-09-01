import React from 'react'
import brackets from 'src/assets/assets/svg/Brackets.jsx'

const TagLine = ({className, children}) => {
    return (
        <div className={`tagline flex items-center ${className || ''}`}>
            {brackets("left")}
            <div className='mx-3 text-[#ADA8C3] '>{children}</div>
            {brackets("right")}
        </div>
    )
}

export default TagLine
