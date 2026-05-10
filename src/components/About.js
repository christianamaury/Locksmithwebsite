import React from "react";
//Image... 
import Mechanic from '../images/Mechanic.jpg'

export const About = () => {
    return (
        <section className='about-section' id='about'>
            <div className='section-content'>

                <div className='about-details'>
                    <h2 className='section-title'>
                        About Us
                    </h2>

                    <p className='about-text'>
                        We&apos;re a mobile automotive locksmith team dedicated to rapid, reliable service. Our licensed and insured experts handle everything from emergency lockouts to advanced key programming and ignition repair on-site. With clear, upfront pricing and a focus on customer care, we deliver professional results with zero hassle. We proudly serve local neighborhoods and surrounding areas.
                    </p>

                    <div className='about-stats'>
                        <div className='about-stat-card'>
                            <p className='about-stat-number'>20+</p>
                            <p className='about-stat-label'>Happy Clients</p>
                        </div>

                        <div className='about-stat-card'>
                            <p className='about-stat-number'>5+</p>
                            <p className='about-stat-label'>Years Experience</p>
                        </div>
                    </div>
                </div>

                <div className='about-image-wrapper'>
                    <img src={Mechanic} alt='Automotive locksmith service' className='about-image'/>
                </div>
            </div>
        </section>
    )
}