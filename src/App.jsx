import React from 'react';
import ProductCard from './components/ProductCard';
import './index.css';
const products = [
  {
    image: 'https://www.gentry.ph/cdn/shop/files/a23891.jpg?v=1744703599&width=990',
    name: 'Patek Philippe Aquanaut Black 38mm 565A-001 2011',
    price:52557,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”',
  },
  { 
    image: 'https://i.pinimg.com/originals/f7/d3/99/f7d399ecf14bd051c2a6be9fbdb0f219.jpg',
    name: 'Patek Philippe Ref. 5370 Split-Seconds Chronograph',
    price: 173000,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”',
  },
  {
    image: 'https://www.gentry.ph/cdn/shop/files/CopyofA050811_64200a91-b983-4f5f-abfd-29d71be4b267.jpg?v=1748245281&width=533',
    name: 'Patek Philippe Aquanaut Rose Gold Choco 5167R-001 2013',
    price: 52300,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”',
  },
  {
    image: 'https://www.gentry.ph/cdn/shop/files/A18431_1_9dbc10da-3cb5-4675-a0dd-60422d36db0b.jpg?v=1744349738&width=533',
    name: 'Patek Philippe Twenty ~4 White w/ Diamonds 25mm 4910 2008',
    price: 11781,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”',
  },
  
  {
    image: 'https://www.gentry.ph/cdn/shop/files/A17491_08ce0af7-9b71-4901-9e3f-09e6b5913474.jpg?v=1744349145&width=533',
    name: 'Patek Philippe Twenty ~ 4 Black w/ Diamonds 25mm 4190 2008',
    price: 11781,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”',
  },
  {
    image: 'https://www.gentry.ph/cdn/shop/files/a23841.jpg?v=1744703614&width=533',
    name: 'Patek Philippe Twenty ~ 4 Full Mini Rose Gold White w/ Diamonds 25mm 4908 - 11R Circas 2010',
    price: 22222,
    description: '“Patek Philippe is a Swiss luxury watch brand, admired for its timeless design, fine craftsmanship, and lasting value.”.',
  },
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>PATEK PHILIPPE</h1>
        <p>"a Swiss luxury watchmaker and clock manufacturer, located in the Canton of Geneva and the Vallée de Joux.”</p>
      </header>
      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image} 
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;