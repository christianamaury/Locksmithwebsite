import React from "react";
import AssistanceGallery1 from "../images/AssistanceGallery1.png";
import AssistanceGallery2 from "../images/AssistanceGallery2.png";
import AssistanceGallery3 from "../images/AssistanceGallery3.png";

export const Gallery = () => {
    return (
        <section className='gallery-section' id='gallery'>
            <h2 className='section-title'>
                Gallery
            </h2>

            <div className='section-content'>
                <ul className='gallery-list'>
                   <li className='gallery-item'>
                         <img src= {AssistanceGallery1} alt='Road Assistance' className='gallery-image'/>
                    </li>
                    <li className='gallery-item'>
                         <img src= {AssistanceGallery2} alt='Road Assistance' className='gallery-image'/>
                    </li>
                    <li className='gallery-item'>
                         <img src= {AssistanceGallery3} alt='Road Assistance' className='gallery-image'/>
                    </li>
                </ul>
            </div>
        </section>
    )
}