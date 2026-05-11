import React from 'react';
import {Car, KeyRound, Keyboard, Wrench, Clock3} from "lucide-react";
import Image1 from "../images/Images1.png";
import Image2 from "../images/Images2.png";
import Image3 from "../images/Images3.png";
import Image4 from "../images/Images4.png";
import Image5 from "../images/Images5.png";
import Image6 from "../images/Images6.png";

const services = [
    {
        title: "Car Lockout Assistance",
        description: "Fast, damage-free entry for all makes and models—day or night.",
        icon: Car,
        image: Image1
    },
    {
        title: "Key Replacement",
        description: "Cut and replace lost or stolen car keys and key fobs on-site.",
        icon: KeyRound,
        image: Image2
    },
    {
        title: "Key Programming",
        description: "Advanced programming for transponder keys, remotes, and push-to-start fobs.",
        icon: Keyboard,
        image: Image3
    },
    {
        title: "Broken Key Extraction",
        description: "Precision removal of snapped keys without damaging your locks.",
        icon: Wrench,
        image: Image4
    },
    {
        title: "Emergency Locksmith",
        description: "Rapid response when you need help the most—anywhere, anytime.",
        icon: Clock3,
        image: Image5
    },
    {
        title: "Mobile Mechanic Service",
        description: "On-site diagnostics and repairs to get you back on the road quickly.",
        icon: Car,
        image: Image6
    }
];
const additionalServices = [
    "Radiator replacement",
    "Water pumps",
    "Alternators",
    "Power steering pumps",
    "Fuel pumps",
    "Tune ups",
    "Suspension",
    "Steering components",
    "AC system checks and replacements",
    "Brakes",
    "Scantool diagnostics",
    "Vehicle pre purchase inspections",
    "Towing",
    "Car Key Programming"
];

export const Menu = () => {
    return (
        <section className='services-section' id='services'>
            <div className='section-content'>
                <div className='services-header'>
                    <h2 className='section-title'>Our Services</h2>
                    <p className='services-subtitle'>Discover what we can do for you</p>
                </div>
                <div className='services-list-panel'>
                    <ul className='services-list-grid'>
                        {additionalServices.map((service) => (
                            <li key={service} className='services-list-item'>
                                <span className='services-list-badge' aria-hidden='true'>
                                    <Car/>
                                </span>
                                <span>{service}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='services-grid'>
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.title}
                                className='service-card'
                                style={{backgroundImage: `url(${service.image})`}}
                            >
                                <div className='service-card-overlay'/>
                                <div className='service-card-content'>
                                    <div className='service-icon'>
                                        <Icon/>
                                    </div>

                                    <h3 className='service-title'>{service.title}</h3>
                                    <p className='service-description'>{service.description}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}
