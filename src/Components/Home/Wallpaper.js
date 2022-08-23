import React, { Component } from "react";
import { Link } from "react-router-dom";
import "../../style.css";
import icon from "../Common/FooterAssets/icon.png"


export default class Wallpaper extends Component {
  //for set state we use constructor method in classbased component
  constructor() {
    super();
    
    this.state = {
      locations: [],
      restaurants: [],
      users : []
    };
  }
  
  //-------------------------------------------------life cycle method ------------------------------------------------
  componentDidMount() {
    fetch("https://zomato-server-mdurgarao.herokuapp.com/location", { method: "GET" })
    .then((res) => res.json())
    .then((data) => this.setState({ locations: data.data }));
    
  }
  //-----------------------------------for getting options value we need to fetch the data -----------------------------
  fetchRestaurants = (event) => {
    fetch(`https://zomato-server-mdurgarao.herokuapp.com/restaurant/${event.target.value}`, {
      method: "GET",
    })
      .then((res) => res.json())
      .then((data) => this.setState({ restaurants: data.data }));
  };

  //---------------------------------------------------render--------------------------------------------------
  render() {
    // -------------------------------------create const for map the fetch api--------------------------------
    let locationoptions =
    this.state.locations &&
    this.state.locations.map((item) => {
      return (
        
        <option key={item.name} value={item.city_id} className="locationDropdown">
            {item.name}
          </option>
        
        );
      });
      //-------------------------------------------create const for fetch api and map for all data---------------------
      let restaurantsList = this.state.restaurants.length && (
        <div className="inputData">
        {this.state.restaurants.map((item) => (
          <div key={item.id} className="inputdatafetch">
            <Link to={`/details/${item.name}`}><img className="wallpaperImg"  src={item.thumb} alt="iamge"/></Link>
              <Link to={`/details/${item.name}`} className="fetchname">{item.name}</Link>
          </div>
          ))}
          
      </div>
    );
  
    //---------------------------------------------------return-------------------------------------------------------
    return (
      <div>
        <div className="wallpaperheader" >
          <br />
          {/* <!-- ADDING LOGO --> */}
          <div className="logocontainer">
            <div className="logo">e!</div>
          </div>
          <div>
            <br />
            <p className="heading">
              <b>Find the best restaurants, cafes, and bars</b>
            </p>
            {/* <!-- ADDING ONE CONTAINER INSIDE LOCATION FINDER AND SEARCH BOX --> */}

            <div className="container">
              <select className="select" onChange={this.fetchRestaurants}>
                <option value={0}>Select</option>
                {locationoptions}
              </select>
              {/* <!-- THIS IS SEARCH BOX WITH ICON --> */}
              <span id="icon"><img id='iconimage'src={icon} height='20px' alt="LOGO"></img></span>
              <input className="text" type="text" placeholder="Search Restaurants"/>
              {restaurantsList}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

