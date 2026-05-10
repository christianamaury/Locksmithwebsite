import React from 'react';
import {Link} from "react-scroll";
//Image... 
import HeaderImg from '../images/HeaderImg.png'

export const Hero = () => {
    return (
        <main>
            <section className='hero-section' id='hero' style={{backgroundImage: `url(${HeaderImg})`}}>
                <div className='hero-overlay'>
                    <div className='section-content'>
                        <div className='hero-details'>
                            <h1 className='title'>
                                On-demand car locksmith
                            </h1>

                            <p className='description'>
                                Locked out or lost your keys? The Automotive Locksmith gets you back on the road fast with expert car lockout, key replacement, key programming, and ignition repair. Licensed and insured technicians arrive with the right tools—anytime, anywhere; 7 days a week.
                            </p>
                            
                            <div className='buttons'>
                                <Link activeClass='active' to='contact' spy={true} smooth={true} offset={-90} duration={500} className='button primary-button'>
                                    Get Help Fast
                                </Link>
                                <Link activeClass='active' to='about' spy={true} smooth={true} offset={-90} duration={500} className='button secondary-button'>
                                    Learn More
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}