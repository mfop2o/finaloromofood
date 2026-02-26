
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, User, MapPin, ArrowLeft, Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const RegionalRecipes = () => {
  const { region } = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');

  // Mock regional data with images
  const regionData: any = {
    arsi: {
      name: 'Arsii',
      description: 'Known for highland cuisine with barley, wheat, and dairy products',
      color: 'bg-amber-500',
      recipes: [
        { 
          id: 1, 
          name: 'Chuko', 
          prepTime: '2 hours', 
          difficulty: 'Easy', 
          description: 'Roasted barley dish',
          image: '/oromo cultural food/Arsii/Chuko.png'
        },
        { 
          id: 2, 
          name: 'Marqaa', 
          prepTime: '30 mins', 
          difficulty: 'Easy', 
          description: 'Traditional butter milk',
          image: '/oromo cultural food/Arsii/Marqaa.jpg'
        },
        { 
          id: 3, 
          name: 'Qorii Barley', 
          prepTime: '1 hour', 
          difficulty: 'Medium', 
          description: 'Spiced barley stew',
          image: '/oromo cultural food/Arsii/Qorii.jpg'
        }
      ]
    },
    borana: {
      name: 'Boorana',
      description: 'Pastoral cuisine featuring milk products and meat dishes',
      color: 'bg-red-500',
      recipes: [
        { 
          id: 4, 
          name: 'Buna Qalaa', 
          prepTime: '45 mins', 
          difficulty: 'Easy', 
          description: 'Milk and Coffee products',
          image: '/oromo cultural food/Boorana/Buna Qalaa.jpg'
        },
        { 
          id: 5, 
          name: 'Kochee', 
          prepTime: '2 hours', 
          difficulty: 'Intermediate', 
          description: 'Traditional meat and milk products',
          image: '/oromo cultural food/Boorana/Kochee.jpg'
        }
      ]
    },
    guji: {
      name: 'Gujii',
      description: 'Coffee region specializing in coffee-based dishes and Traditional porridge/Marqaa',
      color: 'bg-orange-500',
      recipes: [
        { 
          id: 6, 
          name: 'Coffee Dishes', 
          prepTime: '1 hour', 
          difficulty: 'Medium', 
          description: 'Coffee-infused and milk products cuisine',
          image: '/oromo cultural food/Gujii/Buna Qalaa.jpg' },
        { 
          id: 7, 
          name: 'Marqaa', 
          prepTime: '30 mins', 
          difficulty: 'Easy', 
          description: 'Traditional based porridge preparation',
          image: '/oromo cultural food/Gujii/Marqaa.jpg'
        }
      ]
    },
    jimma: {
      name: 'Jimmaa',
      description: 'Rich and flavor,grain-based and Meat based Foods',
      color: 'bg-yellow-500',
      recipes: [
        { 
          id: 8, 
          name: 'Meats based', 
          prepTime: ' 30 Minutes', 
          difficulty: 'Easy', 
          description: 'Rich and flavorful ',
          image: '/oromo cultural food/Jimmaa/Diimina.jpg'
        },
        { 
          id: 9, 
          name: 'Affeelamaa', 
          prepTime: '3 hours', 
          difficulty: 'Medium', 
          description: 'Made from different Grains',
          image:'/oromo cultural food/Jimmaa/Affeelamaa.jpg'
        },
         { 
          id: 10, 
          name: 'Kochee', 
          prepTime: '2 hours', 
          difficulty: 'Medium', 
          description: 'Made from meats and butter',
          image:'/oromo cultural food/Jimmaa/Kochee.jpg'
        }
      ]
    },
    wellega: {
      name: 'Wallaggaa',
      description: 'Traditional dishes,Meat based and Milk based',
      color: 'bg-green-500',
      recipes: [
        { 
          id: 11, 
          name: 'Anchote', 
          prepTime: '3 hours', 
          difficulty: 'Medium', 
          description: 'Traditional dishes',
          image: '/oromo cultural food/wallaggaa/Anchote.jpg'
           },
        { 
          id: 12, 
          name: 'Ukkaamsaa', 
          prepTime: '30 min', 
          difficulty: 'Intermediate', 
          description: 'Meat based food',
          image: '/oromo cultural food/wallaggaa/Ukkaamsaa.jpg'
        },
        { 
          id: 13, 
          name: 'Chororsaa', 
          prepTime: '3hoursm', 
          difficulty: 'Intermediate', 
          description: 'Made from red teff, milk based, and butter',
          image: '/oromo cultural food/wallaggaa/Chororsa.jpg'
        }
      ]
    },
    shewa: {
      name: 'Shawaa',
      description: 'Foods and drinks',
      color: 'bg-blue-500',
      recipes: [
        { 
          id: 12, 
          name: 'Caccabsaa', 
          prepTime: '2 hours', 
          difficulty: 'Medium', 
          description: 'Diverse mixed dishes',
          image: '/oromo cultural food/Shawaa/Caccabsaa1.jpg'
        },
         { 
          id: 12, 
          name: 'Farsoo', 
          prepTime: '2 hours', 
          difficulty: 'Medium', 
          description: 'Diverse mixed dishes',
          image: '/oromo cultural food/Shawaa/Farsoo.jpg'
        },
          { 
          id: 12, 
          name: 'Qumusii', 
          prepTime: '3 hours', 
          difficulty: 'Medium', 
          description: 'Diverse mixed dishes',
          image: '/oromo cultural food/Shawaa/Qumusii.jpg'
        }
      ]
    }
  };

  const currentRegion = regionData[region?.toLowerCase() || 'arsi'] || regionData.arsi;

  const filteredRecipes = currentRegion.recipes.filter((recipe: any) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterBy === 'all' || recipe.difficulty.toLowerCase() === filterBy)
  );

  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Region Header */}
        <div className="text-center mb-12">
          <div className={`w-24 h-24 ${currentRegion.color} rounded-full mx-auto mb-6 flex items-center justify-center`}>
            <MapPin className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{currentRegion.name} Traditional Foods and Drinks</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{currentRegion.description}</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          >
            <option value="all">All Difficulty Levels</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRecipes.map((recipe: any) => (
            <Link key={recipe.id} to={`/recipe/${recipe.id}`} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={recipe.image} 
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-medium">
                      {currentRegion.name}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      Region
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {recipe.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{recipe.description}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {recipe.prepTime}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {recipe.difficulty}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No recipes found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default RegionalRecipes;
