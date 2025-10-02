import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Map from '../components/Map';

const ContactUs = () => {
    const branches = [
        {
            name: "King George Branch",
            address: "King George St, Jerusalem",
            phone: "02-1234567",
            hours: "Sunday - Thursday: 08:00 - 20:00, Friday: 08:00 - 14:00",
            notes: "Closed on Saturday"
        },
        {
            name: "German Colony Branch",
            address: "Emek Refaim St, Jerusalem",
            phone: "02-7654321",
            hours: "Sunday - Thursday: 09:00 - 21:00, Friday: 09:00 - 15:00",
            notes: "Closed on Saturday"
        },
        {
            name: "Talpiot Industrial Zone Branch",
            address: "HaUman St, Jerusalem",
            phone: "02-9876543",
            hours: "Sunday - Thursday: 07:00 - 18:00, Friday: 07:00 - 13:00",
            notes: "Closed on Saturday"
        }
    ];

    const [activeTab, setActiveTab] = useState(branches[0].name);

    return (
        <>
            <Header title="Contact Us" bg="bg-success" color="text-light" />
            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">
                        <Map />
                    </div>
                </div>

                <div className="row mt-5">
                    <div className="col-12">
            
                        <ul className="nav nav-tabs" id="myTab" role="tablist">
                            {branches.map((branch, index) => (
                                <li className="nav-item" role="presentation" key={index}>
                                    <button
                                        className={`nav-link ${activeTab === branch.name ? 'active' : ''}`}
                                        id={`${branch.name.replace(/\s/g, '-')}-tab`}
                                        data-bs-toggle="tab"
                                        data-bs-target={`#${branch.name.replace(/\s/g, '-')}`}
                                        type="button"
                                        role="tab"
                                        onClick={() => setActiveTab(branch.name)}
                                    >
                                        {branch.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        
                        <div className="tab-content" id="myTabContent">
                            {branches.map((branch, index) => (
                                <div
                                    className={`tab-pane fade p-3 ${activeTab === branch.name ? 'show active' : ''}`}
                                    id={`${branch.name.replace(/\s/g, '-')}`}
                                    role="tabpanel"
                                    aria-labelledby={`${branch.name.replace(/\s/g, '-')}-tab`}
                                    key={index}
                                >
                                    <h4 className="text-primary">{branch.name}</h4>
                                    <p><strong>Address:</strong> {branch.address}</p>
                                    <p><strong>Phone:</strong> {branch.phone}</p>
                                    <p><strong>Hours:</strong> {branch.hours}</p>
                                    <p><strong>Notes:</strong> {branch.notes}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ContactUs;