import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import brainwave from 'src/assets/assets/brainwave.svg';
import  {navigation} from 'src/constants/index.js';
import Button from './Button';
import MenuSvg from 'src/assets/assets/svg/MenuSvg.jsx';
import { HambugerMenu } from './design/design/Header';
import { disablePageScroll, enablePageScroll } from 'scroll-lock';


const Header = () => {

    const pathname = useLocation();
    const[openNavigation, setOpenNavigation] = useState(false); //true false se whetehr to show anything or to hide anything

    //to turn it on and off-MenuSvg {openNavigation}
    const toggleNavigation = () => {
        if(openNavigation){ //If the menu is already open: close the menu
            setOpenNavigation(false);
            //when toggle the navigation off we want to enable the page scroll .For bg page
            enablePageScroll()
        }
        else{
            setOpenNavigation(true);
            disablePageScroll()
        }
    };

    const HandleClick = () => { //his is used when you click a link inside the menu (like "About", "Contact", etc.).
        //that means we clicked and we are ready to go somewhere else
        if(!openNavigation) return;//If menu isn’t open → do nothing (return).
        enablePageScroll()
        setOpenNavigation(false)
    }

    return (
        <div className={`fixed top-0 w-full left-0 z-50 border-b border-[#252134] lg:bg-[#0E0C15]/90 lg:backdrop-blur-sm ${openNavigation ? 'bg-[#0E0C15]' : ' lg:bg-[#0E0C15]/90 backdrop-blur-sm'} `}>
            {/* //This is the flex container inside the header. for children*/}
            <div className='flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4'>
                
                {/* logo */}
                <a className='block w-[12rem] xl:mr-8' href="#hero">
                    <img src={brainwave} width={190} height={40} alt='Brainwave' />
                </a>

                {/* On desktop (lg:): flex is forced no matter what, so links always appear. */}
                <nav className={` ${openNavigation ? 'flex' : 'hidden'} fixed top-[5rem] left-0 right-0 bottom-0 bg-[#0E0C15] lg:static lg:flex lg:mx-auto lg:bg-transparent`}>
                    <div className='relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row'>
                        {navigation.map((item) => (
                            <a key={item.id} href={item.url} onClick={HandleClick} className={`block relative font-code text-2xl uppercase text-[#FFFFFF] transition-colors hover:text-purple-400 ${item.onlyMobile ? 'lg:hidden' : ""} px-6 py-6 md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold ${item.url === pathname.hash ? 'z-2 lg:text-[#FFFFFF]' : 'lg:text-[#FFFFFF]/50'} lg:leading-5 lg:hover:text-purple-400 xl:px-12`}>
                                {item.title}
                            </a>
                        ))}
                    </div>
                    <HambugerMenu></HambugerMenu>
                </nav>

                <a href='#signup' className='button hidden mr-8 text-[#FFFFFF]/50 transition-colors hover:text-purple-400 lg:block'>New Account</a>
                <Button className='sm:hidden lg:flex '  href='#login'>Sign in </Button>
                
                {/* hamburger button */}
                {/* You click the hamburger button → toggleNavigation() → sets openNavigation = true.     ----  Now the <nav> class becomes flex, so the whole nav (including <HambugerMenu/>) renders visibly.*/}
                <Button className="ml-auto lg:hidden" px="px-3" onClick={toggleNavigation}> <MenuSvg openNavigation={openNavigation}/> </Button> 
            </div>
        </div>
    )
}

export default Header


//z-50 → sets the z-index to 50. This ensures the element appears above most other content (useful for navbars, modals, etc.).
//bg-n-8/90 → background color with opacity. (bg-n-8 = bg color  | 90 = opacity)
//backdrop-blur-sm → applies a small blur effect to the background behind the element. This gives a frosted-glass look.
//border-b → adds a border only on the bottom of the element.
//border-n-6 → applies your custom color "n-6" to the border.
//lg - large devices, xl - extra large, max-xl 

//nav-div-(we want to show our nav-items), to easily map over our nav items we can create a folder within our src called constants
//uske andr index.js contains pricing and alot of other things. so ytr didnt wanted us to hard code it, so we have written it in that file and we can map it here
//import { navigation } from '../constants';
//{navigation.map((item) => (
    //     <a key={item.id} href={item.url}>
    //         {item.title}
    //     </a>
// ))}
//using this we are mapping over all of the properties


//now to figure out which linked is currently cicked, meaning are we on features,pricing. To do that we can use special property from react-router-dom
//const pathname = useLocation();  This will give us acess to current url we are on


//we are combining mobile menu with desktop menu. ki jo jis desktop mai dikhe wahi mobile mai bhi uske liye hamne MenuSvg and Hamburger Menu ko import kiya hai. we will modify the first div into a template string using ``
//${openNavigation ? 'bg-n-8' : 'bg-n-8/90 backdrop-blur-sm'  through this we are checking if our navigation is currently open in our mobile. If youll make usestate(true) then dikhega

// ${openNavigation ? 'flex' : 'hidden'} Mobile (small screens)
//If openNavigation === true → shows (flex), else hidden.