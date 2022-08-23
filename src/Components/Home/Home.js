import React, { Component } from 'react'
import Footer from '../Common/Footer'
import Quicksearch from '../Home/Quicksearch'
import Wallpaper from '../Home/Wallpaper'

export default class Home extends Component {
  render() {
    return (
      <div>
        <Wallpaper/>
        <Quicksearch/>
         <br/>
         <br/>
        <Footer/>
        <br/>
      </div>
    )
  }
}
