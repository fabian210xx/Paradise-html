import { Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import type { Plant } from "@shared/schema";
import { useState } from "react";

interface ProductCardProps {
  plant: Plant;
}

export default function ProductCard({ plant }: ProductCardProps) {
  const dispatch = useDispatch();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    dispatch(addToCart({ plant }));
    
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <img 
        src={plant.imageUrl} 
        alt={plant.name} 
        className="w-full h-48 object-cover"
        loading="lazy"
      />
      <div className="p-6">
        <h4 className="font-semibold text-lg mb-2">{plant.name}</h4>
        <p className="text-gray-600 text-sm mb-4">{plant.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-forest">${plant.price}</span>
          <button 
            className={`font-medium py-2 px-4 rounded-lg transition-colors duration-200 ${
              isAdding 
                ? "bg-green-500 text-white" 
                : "bg-sand hover:bg-orange-500 text-white"
            }`}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                ¡Agregado!
              </>
            ) : (
              <>
                <Plus className="mr-1 h-4 w-4 inline" />
                Agregar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
