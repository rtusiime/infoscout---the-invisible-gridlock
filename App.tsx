import React from 'react';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Hero } from './components/sections/Hero';
import { Diagnosis } from './components/sections/Diagnosis';
import { ThePivot } from './components/sections/ThePivot';
import { Blueprint } from './components/sections/Blueprint';
import { Solution } from './components/sections/Solution';
import { CallToAction } from './components/sections/CallToAction';

function App() {
  return (
    <main className="bg-slate-950 text-slate-50 selection:bg-teal-500 selection:text-white">
      <ScrollProgress />
      
      <Hero />
      <Diagnosis />
      <ThePivot />
      <Blueprint />
      <Solution />
      <CallToAction />
      
    </main>
  );
}

export default App;