import React, { useRef } from 'react'
import Section from './Section'
import Button from './Button'
import robotImg from "src/assets/assets/hero/robot.jpg";
import heroBg from "src/assets/assets/hero/hero-background.jpg";
import curveImg from "src/assets/assets/hero/curve.png";
import { BackgroundCircles } from 'src/components/design/design/Hero.jsx';
import { BottomLine } from 'src/components/design/design/Hero.jsx';
import { Gradient } from 'src/components/design/design/Hero.jsx';
import { heroIcons } from '../constants';
import { ScrollParallax } from 'react-just-parallax';
import Generating from './Generating';
import Notification from './Notification';
import CompanyLOgos from './CompanyLOgos';

const Hero = () => {

    const parallaxRef = useRef(null);

    return (
        <Section className="pl-[5rem] pr-[5rem]  pt-[10rem] -mt-[5.25rem] " crosses crossesOffset="lg:translate-y-[5.25rem]" customPaddings id="hero">
            <div className='container relative' ref={parallaxRef}>
                <div className='relative z-1 max-w-[62rem] mx-auto text-center mb-[3.875rem] md:mb-20 lg:mb-[6.25rem]'>
                    <h1 className='h1 mb-6'>
                        Explore the Possibilities of &nbsp;AI&nbsp;chatting with {` `}
                        <span className='inline-block relative'> BrainWave{" "} <img src={curveImg} className='absolute top-full left-0 w-full xl:-mt-2' width={624} height={28} alt='curve'/> </span>
                    </h1>
                    <p className="body-1 mt-3 max-w-3xl mx-auto mb-6 text-[#CAC6DD] lg:mb-8 ">Unleash the power of AI within BrainWave. Upgrade your productivity with BrainWave, the openAI chat app.</p>
                    <Button href="/pricing" white className="text-black mt-3" >GET STARTED</Button>
                </div>

                <div className='relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24'>
                    <div className='relative z-[1] p-0.5 rounded-2xl bg-conic-gradient mb-10'>
                        <div className='relative bg-[#0E0C15] rounded-[1rem] '>
                            <div className = "h-[1.4rem]  bg-[#43435C] rounded-t-[0.9rem] "/>
                            <div className='aspect-[33/40]  rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490] '>
                                <img src={robotImg} className='w-full scale-[1.7] translate-y-[8%] md:scale-[1] md:-translate-y-[10%] lg:-translate-y-[23%]' width={1024} height={490} alt='AI'/>

                                <Generating className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2"/>
                                
                                
                                <ScrollParallax isAbsolutelyPositioned>
                                    <ul className='absolute -left-[4.5rem] bottom-[7.5rem] px-1 py-1 bg-[#474060]/40 backdrop-blur border border-[#FFFFFF]/10 rounded-2xl xl:flex'>
                                        {heroIcons.map((icon, index) =>(
                                            <li className='p-3' key={index}>
                                                <img src={icon} width={24} height={25} alt="icon" />
                                            </li>
                                        ))}
                                    </ul>
                                </ScrollParallax>
                                <ScrollParallax isAbsolutelyPositioned>
                                    <Notification className=" absolute -right-[4.5rem] bottom-[11rem] w-[18rem] xl:flex" title="Code Generation" />
                                </ScrollParallax>
                            </div>
                        </div>
                        <Gradient></Gradient>
                        

                    </div>
                    <div className='absolute -top-[54%] left-1/2 w-[234%] -translate-x-1/2 md:-top-[46%] md:w-[138%] lg:-top-[104%]'>
                        <img src={heroBg} className='w-full'  width={1440} height={1800} alt="hero(Background img blue)" />
                    </div>
                    <BackgroundCircles></BackgroundCircles>
                </div>

                <CompanyLOgos className="hidden text-2xl text-white relative pb-2 z-10 mt-20 lg:block "/>

            </div>
            <BottomLine></BottomLine>
        </Section>
    )
}

export default Hero


//ScrollParallax means its gonna move up and down