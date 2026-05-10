import React from 'react';
import {Car, KeyRound, Keyboard, Wrench, Clock3} from "lucide-react";
import AssistanceGallery1 from "../images/AssistanceGallery1.png";
import AssistanceGallery2 from "../images/AssistanceGallery2.png";
import AssistanceGallery3 from "../images/AssistanceGallery3.png";
import Image1 from "../images/Image1.png";
import Image2 from "../images/Image2.jpg";

const services = [
    {
        title: "Car Lockout Assistance",
        description: "Fast, damage-free entry for all makes and models—day or night.",
        icon: Car,
        image: AssistanceGallery1
    },
    {
        title: "Key Replacement",
        description: "Cut and replace lost or stolen car keys and key fobs on-site.",
        icon: KeyRound,
        image: AssistanceGallery2
    },
    {
        title: "Key Programming",
        description: "Advanced programming for transponder keys, remotes, and push-to-start fobs.",
        icon: Keyboard,
        image: AssistanceGallery3
    },
    {
        title: "Broken Key Extraction",
        description: "Precision removal of snapped keys without damaging your locks.",
        icon: Wrench,
        image: Image1
    },
    {
        title: "Emergency Locksmith",
        description: "Rapid response when you need help the most—anywhere, anytime.",
        icon: Clock3,
        image: Image2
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
                                <span className='services-list-badge' aria-hidden='true'>•</span>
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