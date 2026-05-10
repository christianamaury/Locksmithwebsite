import React from 'react';
import {Link} from "react-scroll";
//Image... 
import Image1 from '../images/Image1.png'
import Image2 from '../images/Image2.jpg'

export const Hero = () => {
    return (
        <main>
            <section className='hero-section' id='hero'>
                <div className='section-content'>
                    <div className='hero-details'>
                        <h2 className='title'>
                            Fast & Reliable Roadside Assistance in Arizona Available 24/7
                        </h2>

                        <h3 className='subtitle'>
                        Locked out? We're on the way - Phoenix and Surrounding Areas
                        </h3>

                        <p className='description'>
                        {/* Needs to be updated  */}
                        At A Plus Roadside Rescue, we specialize in quick and professional locksmith services across Phoenix and surrounding areas. Whether you’re locked out of your car, lost your keys, or need an emergency lock replacement, our certified technicians are ready to help 24/7. With transparent pricing, rapid response times, and trusted service, we get you back on the road — safely and stress-free.”
                        </p>
                        
                        <div className='buttons'>
                            <Link activeClass='active' to='menu' className='button order-now'> Our Services </Link>
                            <a href='tel:+14804425228' className='button contact-us'> (480) 442-5228 </a>
                        </div>
                    </div>
                    <div className='hero-image-wrapper'>
                        <img src={Image2} alt='Road Assistance' className='hero-image'/>
                    </div>
                </div>
            </section>
        </main>
    )
}