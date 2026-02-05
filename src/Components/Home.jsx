import React from "react";
import Homevid from "../assets/Homevid.mp4";
import Lice from "../assets/Lice.jpeg";
import Blice from "../assets/Blice.jpeg";
import Bracelet from "../assets/Bracelet.jpeg";
import Bracel from "../assets/Bracel.jpeg";
import { FaCartShopping } from "react-icons/fa6";


const Home = () => {
  return (
    <>
      <div className="home">
        <marquee
          class="logo"
          behavior="alternate"
          width="100%"
          direction="right"
        >
          ShineLuxe
                <FaCartShopping />
        </marquee>
        <header>
          <div className="h-div">
            <h1>ShineLuxe</h1>
            <p className="h-desc">Elegance in every sparkle</p>
            <p className="desc-2">
              Discover handcrafted jewellery pieces that add sparkle to life's
              moments. From daily elegancve to special occasions, find your
              shine with ShineLuxe.
            </p>
          </div>
          <div className="home-vid">
            <video className="vid" src={Homevid} autoPlay loop muted />
          </div>
        </header>

        <div className="extra">
          <div className="display">
            <div className="items">
              <img src={Lice} alt="" />
            </div>
            <div className="items">
              <img src={Bracelet} alt="" />
            </div>
            <div className="items">
              <img src={Blice} alt="" />
            </div>
            <div className="items">
              <img src={Bracel} alt="" />
            </div>
          </div>

          {/* <div className="info">
            <p>
              Head Office: Acu-rate Plaza B 98 APT G.L Gate Trade Fair Complex,
              Lagos Badagry Exp. Way Lagos
            </p>
            <p>TEL: 08034465510, 07039288814</p>
            <p>Email: accurate19@gmail.com</p>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Home;
