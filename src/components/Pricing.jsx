import React from 'react'
import smallSphere from 'src/assets/assets/4-small.png'
import Section from 'src/components/Section';
import stars from 'src/assets/assets/pricing/stars.svg'
import Heading from './Heading';
import PricingList from './PricingList';
import {LeftLine, RightLine} from 'src/components/design/design/Pricing.jsx'

const Pricing = () => {
    return (
        <Section crosses={true} className = "overflow-hidden" id="pricing" >
            <div className='container relative z-2'>
                <div className='hidden relative justify-center mb-[6.5rem] lg:flex'>
                    <img src={smallSphere} className='relative z-1' width={255} height={255} alt="sphere" />
                </div>
                <div className='absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none'>
                    <img src={stars} className='w-full' width={950} height={400} alt="stars" />
                </div>
            </div>

            <Heading className='text-center px-55 justify-center mb-10' tag = "Get started with Brainwave" title='Pay once, Use forever'  />
            <div className='my-10 max-w-screen-xl mx-auto px-4'>
                <PricingList/>
                <LeftLine/>
                <RightLine/>
            </div>

            <div className='flex justify-center mt-10'>
                <a href="/pricing" className='text-xs font-code font-bold tracking-wider uppercase border-b'>See the full details</a>
            </div>

        </Section>
    )
}

export default Pricing
