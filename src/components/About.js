import React from "react";
import {Link} from "react-scroll";
import {FacebookIcon, Instagram, Twitter} from "lucide-react";
//Image... 
import Image1 from '../images/Image1.png'
import Logo from '../images/Logo.png'

export const About = () => {
    return (
        <section className='about-section' id='about'>
            <div className='section-content'>
                <div className='about-inage-wrapper'>
                    {/* Image goes here */}
                    <img src={Image1} alt='About' className='about-image'/>
                </div>

                <div className='about-details'>
                    <h2 className='section-title'>
                        About Us
                    </h2>
                    <p>
                        <h4 className='about-size'>
                        At A Plus Roadside Rescue Assistance, we take pride in being the trusted choice for drivers in need of fast and reliable car unlocking solutions.
                        Our mission is to provide quick, professional, and stress-free assistance whenever you find yourself locked out, ensuring peace of mind and getting you back on the road without delay.
                        </h4>
                    </p>

                    {/* Social Media Links and forth should go here */}
                </div>
            </div>
        </section>
    )
}