import React from "react";
import rOne from "../assets/rOne.jpeg";
import rTwo from "../assets/rTwo.jpeg";
import rThree from "../assets/rThree.jpeg";
import rFour from "../assets/rFour.jpeg";
import rFive from "../assets/rFive.jpeg";
import rSix from "../assets/rSix.jpeg";
import rSeven from "../assets/rSeven.jpeg";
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
  const rings = [
    {
      id: 1,
      name: "Classic Gold Band",
      info: "Smooth gold band with a timeless finish.",
      price: "$12,000",
      image: rOne,
    },
    {
      id: 2,
      name: "Silver Promise Ring",
      info: "Elegant silver ring symbolizing commitment.",
      price: "$9,500",
      image: rTwo,
    },
    {
      id: 3,
      name: "Diamond Solitaire Ring",
      info: "Single diamond centerpiece with premium shine.",
      price: "$45,000",
      image: rThree,
    },
    {
      id: 4,
      name: "Rose Gold Heart Ring",
      info: "Romantic heart design in rose gold finish.",
      price: "$14,000",
      image: rFour,
    },
    {
      id: 5,
      name: "Luxury Emerald Ring",
      info: "Emerald-inspired gemstone with bold design.",
      price: "$38,000",
      image: rFive,
    },
    {
      id: 6,
      name: "Minimalist Stack Ring",
      info: "Slim ring perfect for stacking styles.",
      price: "$7,500",
      image: rSix,
    },
    {
      id: 7,
      name: "Vintage Stone Ring",
      info: "Vintage look with detailed stone setting.",
      price: "$18,000",
      image: rSeven,
    },
    {
      id: 8,
      name: "Classic Engagement Ring",
      info: "Traditional engagement ring with refined cut.",
      price: "$55,000",
      image: rOne,
    },
    {
      id: 9,
      name: "Black Onyx Ring",
      info: "Bold black onyx centerpiece for statement wear.",
      price: "$16,000",
      image: rTwo,
    },
    {
      id: 10,
      name: "Infinity Love Ring",
      info: "Infinity symbol representing eternal love.",
      price: "$13,500",
      image: rThree,
    },
    {
      id: 11,
      name: "Luxury Pearl Ring",
      info: "Soft pearl accent with premium band.",
      price: "$22,000",
      image: rFour,
    },
    {
      id: 12,
      name: "Modern Square Ring",
      info: "Square-cut design with contemporary style.",
      price: "$19,000",
      image: rFive,
    },
    {
      id: 13,
      name: "Crystal Accent Ring",
      info: "Crystal-studded band with subtle sparkle.",
      price: "$11,000",
      image: rSix,
    },
    {
      id: 14,
      name: "Royal Sapphire Ring",
      info: "Deep sapphire tone with regal appearance.",
      price: "$40,000",
      image: rSeven,
    },
    {
      id: 15,
      name: "Everyday Silver Band",
      info: "Comfort-fit silver band for daily wear.",
      price: "$8,000",
      image: rOne,
    },
    {
      id: 16,
      name: "Luxury Wedding Ring",
      info: "Premium wedding ring with polished finish.",
      price: "$60,000",
      image: rTwo,
    },
    {
      id: 17,
      name: "Twisted Gold Ring",
      info: "Twisted gold design with elegant curves.",
      price: "$17,000",
      image: rThree,
    },
    {
      id: 18,
      name: "Bold Statement Ring",
      info: "Eye-catching ring designed to stand out.",
      price: "$21,000",
      image: rFour,
    },
    {
      id: 19,
      name: "Luxury Crystal Crown Ring",
      info: "Crown-inspired ring with crystal detailing.",
      price: "$48,000",
      image: rFive,
    },
    {
      id: 20,
      name: "Limited Edition Prestige Ring",
      info: "Exclusive design crafted for luxury lovers.",
      price: "$75,000",
      image: rSix,
    },
  ];

  return (
    <>
      <div className="ring-page">
        <marquee
          class="logo"
          behavior="alternate"
          width="100%"
          direction="right"
        >
          ShineLuxe Rings
        </marquee>
        <ul className="rings">
          {rings.map((product) => (
            <li className="ring" key={product.id}>
              <img src={product.image} alt={product.name} />

              <span className="product-info">
                <p className="desc">ring</p>
                <p className="name">{product.name}</p>
                <p className="info">{product.info}</p>

                <span className="span-buy">
                  <p className="price">{product.price}</p>

                  <button className="blue" onClick={() => openModal(product)}>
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
