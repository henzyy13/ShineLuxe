import React from "react";
import { NavLink } from "react-router-dom";
import { LiaRingSolid } from "react-icons/lia";
import { MdHome } from "react-icons/md";
import { GiNecklaceDisplay } from "react-icons/gi";
import { MdWatch } from "react-icons/md";
import { GiDropEarrings } from "react-icons/gi";
import { FaCartShopping } from "react-icons/fa6";

const Sidebar = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <NavLink to="/">
              <MdHome />
            </NavLink>
          </li>
          <li>
            <NavLink to="/necklace">
              <GiNecklaceDisplay />
            </NavLink>
          </li>
          <li>
            <NavLink to="/ring">
              <LiaRingSolid />
            </NavLink>
          </li>
          <li>
            <NavLink to="/earring">
              <GiDropEarrings />
            </NavLink>
          </li>
          <li>
            <NavLink to="/watch">
              <MdWatch />
            </NavLink>
          </li>
          <span>
            <li>
              <NavLink to="/">
                <FaCartShopping />
              </NavLink>
            </li>
          </span>
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;
