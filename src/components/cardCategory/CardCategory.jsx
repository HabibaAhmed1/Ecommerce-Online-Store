import React from "react";
import { CgSmartHomeWashMachine } from "react-icons/cg";
import { Link } from "react-router-dom";
import "./cardCategory.css";
export default function CardCategory({ title, length }) {
  return (
    <>
      <Link to="/shop" className="card-link">
        <div className="card">
          <div className="icon">
            <CgSmartHomeWashMachine />
          </div>
          <h3>{title}</h3>
          <p>{length}</p>
        </div>
      </Link>
    </>
  );
}
