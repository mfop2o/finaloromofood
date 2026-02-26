import React, { useEffect, useState } from 'react';
import { Play, BookOpen, Users } from 'lucide-react';
import ContributorModal from './ContributorModal';

const backgroundImages = [
  '/images/bg12.png',
  '/images/bg2.png',
  '/images/bg5.png',
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isContributorModalOpen, setIsContributorModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/10 z-0" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center font-extrabold text-amber-700 px-4 py-2 rounded-full text-sm mb-8">
              <span className="w-2 h-2 bg-amber-600 rounded-full mr-2"></span>
              Preserving Culinary Heritage Since Ancient Times
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Diverse
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
                Oromo Cultural Food
              </span>
            </h1>

            <p className="text-l md:text-2l text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Explore traditional recipes passed down through generations. Learn the art of authentic Oromo cooking 
              with our comprehensive video tutorials and cultural stories.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button 
              onClick={() => scrollToSection('recipes')}
              className="border-2 border-amber-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-amber-600 hover:text-white transition-all flex items-center justify-center"> 
              <BookOpen className="h-6 w-6 mr-2" />
              Explore Recipes
            </button>

              <button 
                  onClick={() => setIsContributorModalOpen(true)}
                  className="bg-amber-600 text-white font-bold px-4 py-2 rounded-[30px]  hover:bg-amber-700 transition-colors"
                >
                  Contribute
                </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-amber-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-600 rounded-full mt-2"></div>
          </div>
           <button 
                    onClick={() => setIsContributorModalOpen(true)}
                    className="block w-full text-left px-3 py-2 text-amber-700 font-bold hover:text-amber-700"
                  >
                    Become a Contributor
                  </button>
        </div>
      </section>
      <ContributorModal 
          isOpen={isContributorModalOpen}
          onClose={() => setIsContributorModalOpen(false)}
        />
    </>
  );
};

export default Hero;
