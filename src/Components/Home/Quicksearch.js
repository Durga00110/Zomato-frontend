import React, { Component } from "react";
import "../../style.css";
import Mealtype from "../Home/Mealtype";
export default class Quicksearch extends Component {
  constructor() {
    super();
    this.state = {
      mealtypes: [],
    }
  }
  //component didmount for fetch the data 
  componentDidMount() {
    fetch("https://zomato-server-mdurgarao.herokuapp.com/mealtype", { method: "GET" })
      .then((res) => res.json())
      .then((data) => this.setState({ mealtypes: data.data }));
  }
  render() {
    let quickSearchlist =
      this.state.mealtypes.length &&
      this.state.mealtypes.map((item) => (
        <Mealtype key={item.name}item={item}></Mealtype>
      ));
    return (
      <div>
        <div className="main">
          <br />
          <p className="mainheading">Quick searches</p>
          <p className="mainheadingsub">Discover restaurants by type of meal</p>
          <div className="container-fluid">
            <div className="row">{quickSearchlist}</div>
          </div>
        </div>
        
      </div>
      
    );
  }
}
