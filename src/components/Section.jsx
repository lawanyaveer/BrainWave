// import React from 'react'
import SectionSvg from 'src/assets/assets/svg/SectionSvg.jsx';

const Section = ({ className, id, crosses, crossesOffset, customPaddings,children,}) => {
    return (
    <div id={id} className={`relative ${customPaddings || `py-10 lg:py-16 xl:py-20 ${crosses ? "lg:py-32 xl:py-40" : ""}`} ${className || ""}`}>
        {children}

        <div className="absolute top-0 left-5 w-px h-full bg-[#28262d] pointer-events-none z-0 lg:block lg:left-7.5 xl:left-10" />
        <div className="absolute top-0 right-5 w-px h-full bg-[#28262d] pointer-events-none z-0 md:block lg:right-7.5 xl:right-10" />

        {crosses && (
        <>
            <div className={`hidden absolute top-0 left-7.5 right-7.5 h-0.25 bg-[#28262d] ${ crossesOffset && crossesOffset } pointer-events-none lg:block xl:left-10 right-10`}/>
            <SectionSvg crossesOffset={crossesOffset} />
        </>
        )}
    </div>
    );
};

export default Section;



//this component will act as a common skeleton. which we will reuse in all section components. This component will create all the lines between diff components
//to start walking on this component lets first accept some props, such as classNames


//{children} meaning whatever we pass through here will render right here


//now we are ready to use this section within our application firstly for our hero section