import React from "react";
import eOne from "../assets/eOne.jpeg";
import eTwo from "../assets/eTwo.jpeg";
import eThree from "../assets/eThree.jpeg";
import eFour from "../assets/eFour.jpeg";
import eFive from "../assets/eFive.jpeg";
import eSix from "../assets/eSix.jpeg";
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
  const earrings = [
    {
      id: 1,
      name: "Classic Pearl Studs",
      info: "Timeless pearl studs perfect for everyday elegance.",
      price: "$6,000",
      image: eOne,
    },
    {
      id: 2,
      name: "Gold Hoop Earrings",
      info: "Polished gold hoops with a smooth finish.",
      price: "$9,500",
      image: eTwo,
    },
    {
      id: 3,
      name: "Crystal Drop Earrings",
      info: "Sparkling crystal drops for special occasions.",
      price: "$12,000",
      image: eThree,
    },
    {
      id: 4,
      name: "Minimal Silver Studs",
      info: "Simple silver studs with modern appeal.",
      price: "$5,500",
      image: eFour,
    },
    {
      id: 5,
      name: "Diamond Accent Hoops",
      info: "Luxury hoops featuring diamond accents.",
      price: "$18,000",
      image: eFive,
    },
    {
      id: 6,
      name: "Rose Gold Drop Earrings",
      info: "Elegant rose gold finish with slim silhouette.",
      price: "$11,000",
      image: eSix,
    },
    {
      id: 7,
      name: "Vintage Pearl Drops",
      info: "Classic vintage design with pearl highlights.",
      price: "$10,000",
      image: eOne,
    },
    {
      id: 8,
      name: "Geometric Gold Studs",
      info: "Bold geometric studs for a modern look.",
      price: "$7,500",
      image: eTwo,
    },
    {
      id: 9,
      name: "Sapphire Charm Earrings",
      info: "Deep blue sapphire-inspired charm design.",
      price: "$14,000",
      image: eThree,
    },
    {
      id: 10,
      name: "Elegant Chain Drops",
      info: "Lightweight chain drop earrings for evening wear.",
      price: "$13,500",
      image: eFour,
    },
    {
      id: 11,
      name: "Luxury Pearl Hoops",
      info: "Pearl-detailed hoops with premium finish.",
      price: "$16,000",
      image: eFive,
    },
    {
      id: 12,
      name: "Minimalist Gold Studs",
      info: "Small gold studs designed for daily wear.",
      price: "$6,500",
      image: eSix,
    },
    {
      id: 13,
      name: "Floral Drop Earrings",
      info: "Delicate floral design with dangling detail.",
      price: "$8,500",
      image: eOne,
    },
    {
      id: 14,
      name: "Statement Black Earrings",
      info: "Bold black earrings that elevate any outfit.",
      price: "$9,000",
      image: eTwo,
    },
    {
      id: 15,
      name: "Luxury Crystal Studs",
      info: "Crystal-studded design with premium shine.",
      price: "$15,000",
      image: eThree,
    },
    {
      id: 16,
      name: "Modern Oval Earrings",
      info: "Oval-shaped earrings with polished finish.",
      price: "$7,000",
      image: eFour,
    },
    {
      id: 17,
      name: "Gold Tassel Earrings",
      info: "Tassel-style earrings with a luxury touch.",
      price: "$11,500",
      image: eFive,
    },
    {
      id: 18,
      name: "Pearl & Gold Combo",
      info: "Pearl and gold fusion with elegant design.",
      price: "$14,500",
      image: eSix,
    },
    {
      id: 19,
      name: "Everyday Silver Hoops",
      info: "Lightweight silver hoops for casual looks.",
      price: "$6,800",
      image: eOne,
    },
    {
      id: 20,
      name: "Limited Edition Luxe Earrings",
      info: "Exclusive luxury earrings with premium materials.",
      price: "$20,000",
      image: eTwo,
    },
  ];

  return (
    <>
      <div className="earring-page">
        <marquee
          class="logo"
          behavior="alternate"
          width="100%"
          direction="right"
        >
          ShineLuxe Earrings
        </marquee>
        <ul className="earrings">
          {earrings.map((product) => (
            <li className="earring" key={product.id}>
              <img src={product.image} alt={product.name} />

              <span className="product-info">
                <p className="desc">Earring</p>
                <p className="name">{product.name}</p>
                <p className="info">{product.info}</p>

                <span className="span-buy">
                  <p className="price">{product.price}</p>

                  <button className="green" onClick={() => openModal(product)}>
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
