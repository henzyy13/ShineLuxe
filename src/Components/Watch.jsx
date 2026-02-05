import React from "react";
import wOne from "../assets/wOne.jpeg";
import wTwo from "../assets/wTwo.jpeg";
import wThree from "../assets/wThree.jpeg";
import wFour from "../assets/wFour.jpeg";
import wFive from "../assets/wFive.jpeg";
import wSix from "../assets/wSix.jpeg";
import wSeven from "../assets/wSeven.jpeg";
import { FaCartShopping } from "react-icons/fa6";
import { useState } from "react";
import Modal from "./Modal";

function Products() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };
  const watchProducts = [
  {
    id: 1,
    name: "Classic Leather Watch",
    info: "Minimalist leather strap with stainless steel case.",
    price: "$15,000",
    image: wOne,
  },
  {
    id: 2,
    name: "Luxury Gold Watch",
    info: "Gold-tone finish with premium quartz movement.",
    price: "$28,000",
    image: wTwo,
  },
  {
    id: 3,
    name: "Sport Chronograph",
    info: "Water-resistant design built for active lifestyles.",
    price: "$22,000",
    image: wThree,
  },
  {
    id: 4,
    name: "Executive Wristwatch",
    info: "Elegant dial perfect for formal occasions.",
    price: "$35,000",
    image: wFour,
  },
  {
    id: 5,
    name: "Diamond Bezel Watch",
    info: "Luxury watch with diamond-accented bezel.",
    price: "$60,000",
    image: wFive,
  },
  {
    id: 6,
    name: "Modern Steel Watch",
    info: "Brushed steel design with scratch-resistant glass.",
    price: "$18,000",
    image: wSix,
  },
  {
    id: 7,
    name: "Vintage Classic Watch",
    info: "Retro-inspired face with leather strap.",
    price: "$20,000",
    image: wSeven,
  },
  {
    id: 8,
    name: "Smart Hybrid Watch",
    info: "Classic look with smart activity tracking.",
    price: "$32,000",
    image: wOne,
  },
  {
    id: 9,
    name: "Luxury Chrono Gold",
    info: "Chronograph movement with premium gold finish.",
    price: "$45,000",
    image: wTwo,
  },
  {
    id: 10,
    name: "All-Black Stealth Watch",
    info: "Matte black casing with bold dial.",
    price: "$26,000",
    image: wThree,
  },
  {
    id: 11,
    name: "Royal Blue Dial Watch",
    info: "Deep blue dial with polished silver case.",
    price: "$24,000",
    image: wFour,
  },
  {
    id: 12,
    name: "Skeleton Automatic Watch",
    info: "Open-face design showing internal mechanics.",
    price: "$55,000",
    image: wFive,
  },
  {
    id: 13,
    name: "Outdoor Explorer Watch",
    info: "Durable build with shock resistance.",
    price: "$19,000",
    image: wSix,
  },
  {
    id: 14,
    name: "Rose Gold Elegance",
    info: "Rose gold finish with slim profile.",
    price: "$38,000",
    image: wSeven,
  },
  {
    id: 15,
    name: "Minimalist White Dial",
    info: "Clean white dial with modern numerals.",
    price: "$16,000",
    image: wOne,
  },
  {
    id: 16,
    name: "Carbon Fiber Watch",
    info: "Lightweight carbon fiber casing.",
    price: "$42,000",
    image: wTwo,
  },
  {
    id: 17,
    name: "Classic Roman Numeral",
    info: "Traditional Roman numerals with leather strap.",
    price: "$21,000",
    image: wThree,
  },
  {
    id: 18,
    name: "Luxury Automatic Pro",
    info: "Automatic movement with sapphire glass.",
    price: "$65,000",
    image: wFour,
  },
  {
    id: 19,
    name: "Urban Street Watch",
    info: "Bold design made for everyday wear.",
    price: "$17,000",
    image: wFive,
  },
  {
    id: 20,
    name: "Limited Edition Elite",
    info: "Exclusive design with premium materials.",
    price: "$75,000",
    image: wSix,
  },
  ];

  return (
    <>
      <div className="watch-page">
        <marquee
          class="logo"
          behavior="alternate"
          width="100%"
          direction="right"
        >
          ShineLuxe Wristwatch
        </marquee>
        <ul className="watches">
          {watchProducts.map((product) => (
            <li className="watch" key={product.id}>
              <img src={product.image} alt={product.name} />

              <span className="product-info">
                <p className="desc">Watch</p>
                <p className="name">{product.name}</p>
                <p className="info">{product.info}</p>

                <span className="span-buy">
                  <p className="price">{product.price}</p>

                  <button className="white" onClick={() => openModal(product)}>
                    Buy <FaCartShopping />
                  </button>
                </span>
              </span>
            </li>
          ))}
        </ul>

       
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        product={selectedProduct}
      />
    </>
  );
}

export default Products;
