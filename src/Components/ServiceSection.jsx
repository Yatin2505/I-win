import React from "react";
import "../Styles/ServiceSection.css";


// Card component (optional props)
const ServiceCard = ({ title = "Service Title", description = "Service description here.", image }) => {
    return (
        <div className="service-card">
            {image && <img src={image} alt={title} className="service-img" />}
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};


// Service Section Component
const ServiceSection = () => {
    const services = [
        {
            title: "Laptop Repair",
            description: "Complete hardware & software repair services.",
            image: "https://via.placeholder.com/200",
        },
        {
            title: "Accessories",
            description: "Laptop chargers, keyboards, cooling pads & more.",
        },
        {
            title: "Data Recovery",
            description: "Advanced data recovery solutions.",
            image: "https://via.placeholder.com/200",
        },
    ];


    return (
        <section className="service-section">
            <h2>Our Services</h2>
            <div className="service-container">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        title={service.title}
                        description={service.description}
                        image={service.image}
                    />
                ))}
            </div>
        </section>
    );
};


export default ServiceSection;