import React from 'react'
import {pricing} from 'src/constants'
import Button from "./Button";
import check from 'src/assets/assets/check.svg'


const PricingList = () => {
    return (
        <div className=' flex justify-center gap-[1rem] max-lg:flex-wrap'>
            {pricing.map((item) => (
                <div key = {item.id} className='w-[19rem]  max-lg:w-full h-full px-6 bg-[#0E0C15] border border-[#252134] rounded-[2rem] lg:w-auto even:py-14 odd:py-8 hover:bg-[#1a1625] transition-colors odd:my-4 [&>h4]:first:text-[#FFC876] [&>h4]:even:text-[#AC6AFF] [&>h4]:last:text-[#FF776F]  ' >
                    <h4 className='h4 mb-4 '>{item.title}</h4>
                    <p className='body-2 min-h-[4rem] mb-3 text-[#fffff]/10'>{item.description}</p>
                    <div className='flex items-center px-4 h-[5.5rem] mb-6'>
                        {item.price && (
                            <>
                                <div className='h3'>$</div>
                                <div className='text-[5.5rem] leading-none font-bold' >{item.price}</div>
                            </>
                        )}
                    </div>
                    <Button className='w-full mb-6 ' href={item.price ? '/pricing' : 'mailto:contact@BrainWave.pro'} white={!!item.price}>
                        {item.price ? 'Get Started' : 'Contact us'}
                    </Button>

                    <ul>
                        {item.features.map((feature, index) => (
                            <li key={index} className='flex items-start py-5 border-t border-[#252134]'>
                                <img src={check} width={24} height={24} alt="check" className='mt-1'  />
                                <p className='body-2 ml-4'>{feature}</p>
                            </li>
                        ))}
                    </ul>


                </div>
            ))}
        </div>
    )
}

export default PricingList
