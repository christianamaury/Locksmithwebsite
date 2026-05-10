import React from 'react';
//We can add some images here

export const Menu = () => {
    return (
        <section className='menu-section' id='menu'>
            <div className='section-content'>
                <h2 className='section-title'> Services Offered </h2>
                <h3 className='pricing-subtitle'>
                    Services start at just $39.99 and charges can be reimbursed through your insurance
                </h3>
                <ul className='menu-list'>
                    <li className='menu-item'>
                        {/* Perhaps adding an image here*/}
                        <h3 className='name'>
                            Rapid Response
                        </h3>
                        <p>
                            <li>
                                Vehicle Unlocking
                            </li>

                            <li>
                                Dead Battery Jumpstart
                            </li>

                            <li>
                                Diesel Battery Replacement
                            </li>
                        </p>
                    </li>

                    <li className='menu-item'>
                    {/* Perhaps adding an image here*/}
                        <h3 className='name'>
                            Expert Technicians
                        </h3>
                        <p>
                            <li>
                                Alternator Testing and Replacement
                            </li>

                            <li>
                                Trailer Tire Change
                            </li>

                            <li>
                                Car, Truck, Suv Tire Replacement
                            </li>

                        </p>
                    </li>

                    <li className='menu-item'>
                    {/* Perhaps adding an image here*/}
                        <h3 className='name'>
                            Honest Pricing
                        </h3>
                        <p>
                            <li>
                                AC System Check & Service
                            </li>

                            <li>
                                Check Engine Light Reading & Diagnostics
                            </li>

                            <li>
                                Light Mechanical Work & More 
                            </li>
                        </p>
                    </li>
                </ul>
            </div>
        </section>
       
    )
}