import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Leaf, Plus } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Plant } from "@shared/schema";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: plants = [], isLoading } = useQuery<Plant[]>({
    queryKey: ["/api/plants"],
  });

  const aromaticPlants = plants.filter(plant => plant.category === "aromatic");
  const medicinalPlants = plants.filter(plant => plant.category === "medicinal");

  const getFilteredPlants = () => {
    switch (selectedCategory) {
      case "aromatic":
        return aromaticPlants;
      case "medicinal":
        return medicinalPlants;
      default:
        return plants;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-forest"></div>
      </div>
    );
  }

  return (
    <div id="products-page">
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nuestras Plantas</h2>
            <p className="text-xl text-gray-600">Encuentra la planta perfecta para tu espacio</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === "all"
                  ? "bg-forest text-white"
                  : "bg-white text-forest border border-forest hover:bg-forest hover:text-white"
              }`}
            >
              Todas las Plantas
            </button>
            <button
              onClick={() => setSelectedCategory("aromatic")}
              className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === "aromatic"
                  ? "bg-forest text-white"
                  : "bg-white text-forest border border-forest hover:bg-forest hover:text-white"
              }`}
            >
              Plantas Aromáticas
            </button>
            <button
              onClick={() => setSelectedCategory("medicinal")}
              className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                selectedCategory === "medicinal"
                  ? "bg-forest text-white"
                  : "bg-white text-forest border border-forest hover:bg-forest hover:text-white"
              }`}
            >
              Plantas Medicinales
            </button>
          </div>

          {/* All Plants or Filtered */}
          {(selectedCategory === "all" || selectedCategory === "aromatic") && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-forest mb-8 flex items-center">
                <Leaf className="mr-3" />
                Plantas Aromáticas
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {aromaticPlants.map((plant) => (
                  <ProductCard key={plant.id} plant={plant} />
                ))}
              </div>
            </div>
          )}

          {/* Medicinal Plants Section */}
          {(selectedCategory === "all" || selectedCategory === "medicinal") && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-forest mb-8 flex items-center">
                <Plus className="mr-3" />
                Plantas Medicinales
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {medicinalPlants.map((plant) => (
                  <ProductCard key={plant.id} plant={plant} />
                ))}
              </div>
            </div>
          )}

          {/* Filtered Results */}
          {selectedCategory !== "all" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getFilteredPlants().map((plant) => (
                <ProductCard key={plant.id} plant={plant} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
