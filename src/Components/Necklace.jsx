import React from "react";
import nOne from "../assets/nOne.jpeg";
import nTwo from "../assets/nTwo.jpeg";
import nThree from "../assets/nThree.jpeg";
import nFour from "../assets/nFour.jpeg";
import nFive from "../assets/nFive.jpeg";
import nSix from "../assets/nSix.jpeg";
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
  const necklaceProducts = [
    {
      id: 1,
      name: "Classic Gold Chain",
      info: "Timeless gold chain with a polished finish.",
      price: "$14,000",
      image: nOne,
    },
    {
      id: 2,
      name: "Pearl Pendant Necklace",
      info: "Elegant pearl pendant for refined looks.",
      price: "$18,500",
      image: nTwo,
    },
    {
      id: 3,
      name: "Crystal Drop Necklace",
      info: "Sparkling crystal drop with slim chain.",
      price: "$22,000",
      image: nThree,
    },
    {
      id: 4,
      name: "Minimalist Silver Chain",
      info: "Simple silver chain for everyday wear.",
      price: "$9,500",
      image: nFour,
    },
    {
      id: 5,
      name: "Luxury Emerald Necklace",
      info: "Emerald-inspired pendant with premium shine.",
      price: "$35,000",
      image: nFive,
    },
    {
      id: 6,
      name: "Rose Gold Heart Necklace",
      info: "Romantic heart design in rose gold finish.",
      price: "$16,000",
      image: nSix,
    },
    {
      id: 7,
      name: "Layered Gold Necklace",
      info: "Trendy layered chain design.",
      price: "$19,000",
      image: nOne,
    },
    {
      id: 8,
      name: "Moon Charm Necklace",
      info: "Delicate moon charm with modern appeal.",
      price: "$12,500",
      image: nTwo,
    },
    {
      id: 9,
      name: "Royal Blue Stone Necklace",
      info: "Deep blue stone centerpiece with luxury feel.",
      price: "$27,000",
      image: nThree,
    },
    {
      id: 10,
      name: "Elegant Drop Pendant",
      info: "Slim drop pendant perfect for evening wear.",
      price: "$21,000",
      image: nFour,
    },
    {
      id: 11,
      name: "Luxury Pearl Strand",
      info: "Classic pearl strand necklace with premium finish.",
      price: "$30,000",
      image: nFive,
    },
    {
      id: 12,
      name: "Minimal Bar Necklace",
      info: "Horizontal bar pendant with clean design.",
      price: "$10,000",
      image: nSix,
    },
    {
      id: 13,
      name: "Floral Charm Necklace",
      info: "Floral-inspired charm with delicate chain.",
      price: "$13,500",
      image: nOne,
    },
    {
      id: 14,
      name: "Statement Black Necklace",
      info: "Bold black design for standout outfits.",
      price: "$17,000",
      image: nTwo,
    },
    {
      id: 15,
      name: "Luxury Crystal Necklace",
      info: "Crystal-studded pendant with premium sparkle.",
      price: "$28,000",
      image: nThree,
    },
    {
      id: 16,
      name: "Modern Oval Pendant",
      info: "Oval-shaped pendant with polished look.",
      price: "$15,000",
      image: nFour,
    },
    {
      id: 17,
      name: "Gold Coin Necklace",
      info: "Vintage-inspired gold coin charm.",
      price: "$18,000",
      image: nFive,
    },
    {
      id: 18,
      name: "Luxury Sapphire Pendant",
      info: "Sapphire-toned pendant with elegant chain.",
      price: "$40,000",
      image: nSix,
    },
    {
      id: 19,
      name: "Everyday Silver Necklace",
      info: "Lightweight silver necklace for daily styling.",
      price: "$11,500",
      image: nOne,
    },
    {
      id: 20,
      name: "Limited Edition Prestige Necklace",
      info: "Exclusive luxury necklace with premium design.",
      price: "$65,000",
      image: nTwo,
    },
  ];

  return (
    <>
      <div className="necklace-page">
        <marquee
          class="logo"
          behavior="alternate"
          width="100%"
          direction="right"
        >
          ShineLuxe Necklace
        </marquee>
        <ul className="necklaces">
          {necklaceProducts.map((product) => (
            <li className="necklace" key={product.id}>
              <img src={product.image} alt={product.name} />

              <span className="product-info">
                <p className="desc">necklace</p>
                <p className="name">{product.name}</p>
                <p className="info">{product.info}</p>

                <span className="span-buy">
                  <p className="price">{product.price}</p>

                  <button className="brown" onClick={() => openModal(product)}>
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
