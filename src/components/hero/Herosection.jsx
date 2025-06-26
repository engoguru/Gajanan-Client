// src/components/HeroSection.jsx
import React from 'react';
import Button from '../../ui/Button';

export default function HeroSection() {
    return (
        <section className="relative bg-cover bg-center min-h-screen font-Gilroy flex items-center" style={{ backgroundImage: "url('/herobg.jpg')" }}>
            <div className="absolute inset-0 bg-black/70"></div>
            <div className="relative z-10 max-w-5xl mx-auto px-8 py-16 text-left text-white">
                <p className="text-sm font-semibold mb-2">WE ARE EXPERTS</p>
                <h1 className="text-4xl md:text-7xl font-bold mb-4 leading-tight">
                    Building <span className="text-secondary">Excellence</span><br />
                    Your Team, Our<br />
                    <span className="text-secondary">Expertise</span>
                </h1>
                <p className="mb-8 text-lg font-medium">
                    At GetWork, we specialise in crafting tailored staffing & recruitment solutions that align with your vision. Our expertise goes beyond recruitment—it's about building a workforce that reflects excellence at every level.
                </p>
                <div className="flex space-x-4">
                    <Button>Get Started</Button>
                    <Button variant="secondary">Post Job</Button>
                </div>
            </div>
        </section>
    );
}
