import HeroSlider from "../components/home/HeroSlider";

import {
  categories,
  popularProducts,
  featuredProducts,
  sandoProducts,
  exclusiveDeals,
  summerDeals,
  newArrivals,
  newDeals,
  premiumBurgers,
  parathaBurgers,
  // signatureRolls,
  // familyDeals,
  // burgerDeals,
  // koreanRange,
  // wings,
  // desserts,
  // chickyBites,
  // iceCreamShakes,
  // snacks,
} from "../data/homeData";

import CategorySlider from "../components/home/CategorySlider";
import ProductSection from "../components/home/ProductSection";
import PopularSection from "../components/home/PopularSection";
import PromotionSection from "../components/home/PromotionSection";
import WhyChooseUsSection from "../components/home/WhyChooseUsSection";

const Home = () => {
  return (
    <main className="min-h-screen bg-white">
    
      <main className="mt-30">
        <HeroSlider />
  <CategorySlider categories={categories} />
  <PopularSection />
</main>

      {/* FEATURED */}
      <ProductSection
        eyebrow="Fresh & Delicious"
        title="Featured Products"
        products={featuredProducts}
      />

      {/* SANDO */}
      <ProductSection
        title="Sando"
        products={sandoProducts}
      />

      {/* EXCLUSIVE DEALS */}
      <ProductSection
        title="Exclusive Deals"
        products={exclusiveDeals}
      />
        <PromotionSection/>
      {/* SUMMER DEALS */}
      <ProductSection
        title="Summer Deals"
        products={summerDeals}
      />

      {/* NEW ARRIVAL */}
      <ProductSection
        title="New Arrival"
        products={newArrivals}
      />

      {/* NEW DEALS */}
      <ProductSection
        title="New Deals"
        products={newDeals}
      />

      {/* PREMIUM BURGERS */}
      <ProductSection
        title="Premium Burgers"
        products={premiumBurgers}
      />
            <WhyChooseUsSection/>


   
      <ProductSection
        title="Lacha Paratha Burger"
        products={parathaBurgers}
      />

 {/*
      <ProductSection
        title="Signature Roll Range"
        products={signatureRolls}
      />

      <ProductSection
        title="Exclusive Family Deals"
        products={familyDeals}
      />

  
      <ProductSection
        title="Burger Deals"
        products={burgerDeals}
      />


      <ProductSection
        title="Original Korean Range"
        products={koreanRange}
      />

      <ProductSection
        title="Wing It"
        products={wings}
      />

  
      <ProductSection
        title="Something Sweet"
        products={desserts}
      />

  
      <ProductSection
        title="Chicky Bites"
        products={chickyBites}
      />


      <ProductSection
        title="Ice Cream Shakes"
        products={iceCreamShakes}
      />

   
      <ProductSection
        title="Snacks"
        products={snacks}
      /> */}
     

    </main>
  );
};

export default Home;