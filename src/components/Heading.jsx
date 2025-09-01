import React from 'react'
import TagLine from './TagLine'

const Heading = ({className, title, text, tag}) => {
    return (
        <div className={`${className} max-w-[50rem] mx-auto mv-12 lg:mb-20 md:text-center`}>
            {tag && <TagLine className='mb-4 md:justify-center' > {tag} </TagLine>}
            {title && <h2 className='h2'>{title}</h2>}
            {text && <p className='body-2 mt-4 text-[#757185]'>{text}</p>}
        </div>
    )
}

export default Heading


//this heading will be a very reusable component . we can use it as title , subtitles

//({ className, title }) →
// This is props destructuring.
// Whoever uses <Heading /> can pass className and title values.


//<div className={${className} max-w-[50rem] mx-auto mv-12 lg:mb-20}> →
//This <div> will always have these default Tailwind classes:
//and if at any diff heading . You want to give some diff kind of css . that can be given inside ${classname}. because diff type of heading needs diff type of properties

//{title && <h2 className='h2'>{title}</h2>} →
//If a title is passed, render an <h2> with your custom h2 styling.
//If no title is passed, render nothing (empty).

//inside Benefits. you can render heading like this
//<Heading className="md:max-w-md lg:max-w-2xl" title="Chat Smarter, Not Harder with BrainWave"></Heading>