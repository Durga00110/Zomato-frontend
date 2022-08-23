import React from "react";
import "../../style.css";
import { Link } from "react-router-dom";

export default function Mealtype(props) {
//object distructuring for set prop values in one constants to store data in mealtype
const { name, content, image } = props.item;
 
  return (
    <div className="col-sm-12 col-md-12 col-lg-4 ">
            <div className="tileContainer">
                <div className="tileComponent1">
                    <img src={require('../../' + image)} height="150" width="140" alt="errorimage" />
                </div>
                <div className="tileComponent2">
                    <div className="componentHeading">
                        <Link to={'/filter'}>{name}</Link>
                    </div>
                    <div className="componentSubHeading">
                    {content}
                    </div>
                </div>
            </div>
        </div>
  );
}
