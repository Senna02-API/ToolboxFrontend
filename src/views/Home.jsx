import React from 'react';
import BentoGrid from '../components/BentoGrid';
import Hero from '../components/Hero';

export default function Home() {
  return (
    <div className="home-view">
      <Hero />
      <BentoGrid />
    </div>
  )
}
