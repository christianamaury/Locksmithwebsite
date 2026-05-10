import React from "react";

export const Footer = () => {
    return (
        <footer className='footer-section' id='footer'>
            <div className='section-content footer-main'>
                <div className='footer-brand'>
                    <h3 className='footer-brand-title'>The Automotive Locksmith</h3>
                    <p className='footer-brand-text'>
                        Emergency Automotive Locksmith • Licensed & Insured • Fast Response • 7 Days A Week
                    </p>
                </div>

                <div className='footer-links'>
                    <h4 className='footer-links-title'>Quick Links</h4>
                    <ul>
                        <li><a href='#about'>About</a></li>
                        <li><a href='#services'>Services</a></li>
                        <li><a href='#contact'>Contact</a></li>
                    </ul>
                </div>
            </div>

            <div className='section-content footer-bottom'>
                <p className='copyright-text'>
                    © 2026 The Automotive Locksmith LLC. All rights reserved.
                </p>
                <p className='byline-text'>
                    Created and licensed by Sweetest Interactive AdsMedia
                </p>
            </div>
        </footer>
    )
}