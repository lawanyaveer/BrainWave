//our second big component

import React from 'react'
import Section from './Section'
import Heading from './Heading'
import {benefits} from '../constants'
import Arrow from 'src/assets/assets/svg/Arrow.jsx'
import { GradientLight } from 'src/components/design/design/Benefits.jsx'
import ClipPath from 'src/assets/assets/svg/ClipPath.jsx'

const Benefits = () => {
    return (
        <Section id="features" crosses={true}>
            <div className='container relative z-2 mx-auto px-5'>
                
                <Heading className="md:max-w-md text-4xl lg:max-w-2xl" title="Chat Smarter, Not Harder with BrainWave"></Heading>
                
                <div className='flex flex-wrap justify-center gap-10 mb-10 w-full '>
                    {benefits.map((item) => (
                        <div className='block relative p-0.5 pl-5 pr-5 bg-no-repeat bg-[length:100%_100%] md:max-w-[24rem]' style={{backgroundImage:`url(${item.backgroundUrl})`}} key={item.id}>
                            <div className='relative z-2 flex-col min-h-[22rem] p-[2.4rem] pointer-events-none'>
                                <h5 className="h5 mb-5 ">{item.title}</h5>
                                <p className='body-2 mb-6 text-[#ADA8C3]'>{item.text}</p>
                                <div className='flex items-center mt-auto'>
                                    <img src={item.iconUrl} width={48} height={48} alt="" />
                                    <p className='ml-auto font-code text-xs font-bold text-[#ffffff] uppercase tracking-wider'>Explore More</p>
                                    <Arrow/>
                                </div>
                            </div>

                            {item.light && <GradientLight/>}

                            {/* when u are going to hover you'll see an image this div is for that. */}
                            <div className='absolute inset-0.5 bg-[#0E0C15]' style={{clipPath: "url(#benefits)"}}>
                                <div className='absolute inset-0 opacity-0 transition-opacity hover:opacity-10'>
                                    {item.imageUrl && (<img src ={item.imageUrl} width={380} height={362} alt={item.title} className='w-full h-full object-cover' />)}
                                </div>
                            </div>

                            <ClipPath/>

                        </div>
                    ))}
                </div>

            </div>
        </Section>
    )
}

export default Benefits


//benefits toh pura ek section hai. jiske andr section tag bnaya jisse vo line dikhe but dikh nahi rahe hai . uske andr hmara div jo container ko property dega then heading[jiska hamne ek file bnayi hai]
//
