
import React from 'react';
import Hero from './components/Hero';
import Messages from './components/Messages';
import Memories from './components/Memories';
import Surprise from './components/Surprise';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen selection:bg-pink-100 selection:text-pink-900">
      <Hero />
      <div className="space-y-0">
        <Messages />
        <Memories />
        <Surprise />
      </div>
      <Footer />
    </main>
  );
};

export default App;
