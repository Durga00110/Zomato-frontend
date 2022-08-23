import React from 'react'
import '../../Custom/Footer.css'
import googleplay from'../Common/FooterAssets/googleplay.png'
import appstore from '../Common/FooterAssets/appstore.png'
function Footer() {
  return (
    <>
    <div className="Footercontainer">
    <hr className="Breakline" width="1250px"></hr>
     <div className="logo-select-div">
        <img  className="Zomatoimg" src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png?fit=around|198:42&amp;crop=198:42;*,*"/>
        <div className="selectDrop" >
        <select className="country btn btn-light">
            <option value=""> India</option>
        </select>
        <select className="language btn btn-light">
            <option value="">🌐English</option>
        </select>
       </div>
     </div>
     <br/>
     <br/>
     <div className="gridSystem" >
        <div className="grid1">
            <h6 id='h6'>ABOUT  ZOMATO</h6>
            <nav>
                <a  href="https://www.zomato.com/who-we-are" target="_blank"><p id='p'>Who we are</p></a>
                <a  href="https://www.zomato.com/blog/" target="_blank"><p id='p'>Blog</p></a>
                <a  href="https://www.zomato.com/careers" target="_blank"><p id='p'>Work with Us</p></a>
                <a  href="https://www.zomato.com/investor-relations" target="_blank"><p id='p'>invester Relations</p></a>
                <a  href="https://www.zomato.com/report-fraud" target="_blank"><p id='p'>Report fraud</p></a>
            </nav>
        </div>
        <div className="grid2">
            <h6 id='h6'>ZOMAVERSE</h6>
            <nav>
                <a  href="http://localhost:3000/" target="_blank"><p id='p'>Zomato</p></a>
                <a  href="https://www.feedingindia.org/" target="_blank"><p id='p'>Feeding india</p></a>
                <a  href="https://www.hyperpure.com/" target="_blank"><p id='p'> Hyperpure</p></a>
                <a  href="https://www.zomato.com/zomaland" target="_blank"><p id='p'>Zomaland</p></a>
            </nav>
        </div>
        <div className="grid3">
            <h6 id='h6'>FOR RESTAURANTS</h6>
            <nav>
                <a  href="https://www.zomato.com/partner-with-us" target="_blank"><p id='p'>Partner with us</p></a>
                <a  href="https://play.google.com/store/apps/details?id=com.application.services.partner&hl=en_IN&gl=US" target="_blank"><p id='p'>App for you</p></a>
               
                <h6 id='h6'>FOR ENTERPRISES</h6>
                <a  href="https://www.zomato.com/enterprise-solutions" target="_blank"><p id='p'>Zomato for Work</p></a>
            </nav>
        </div>
        <div className="grid4">
            <h6 id='h6'>LEARN MORE</h6>
            <nav>
                <a  href="https://www.zomato.com/policies/privacy/" target="_blank"><p id='p'>Privacy</p></a>
                <a  href="https://www.zomato.com/policies/security/" target="_blank"><p id='p'>Security</p></a>
                <a  href="https://www.zomato.com/policies/terms-of-service/" target="_blank"><p id='p'>Terms</p></a>
                <a  ><p id='p'> Sitemap</p></a>
            </nav>
        </div>
        <div className="grid5">
            <h6 id='h6'>SOCIAL LINKS</h6>
            <nav >
             <div className='googleplay'>
                <a href="https://play.google.com/store/search?q=zomato&c=apps" target="_blank">
                  <img height="44px" src={googleplay} alt=""/></a>
             </div> 
             <div className='appstore'>
              <a href="https://apps.apple.com/in/app/zomato-food-delivery-dining/id434613896" target="_blank">
                <img height="40px" src={appstore} alt=""/></a>  
            </div> 
            </nav>
        </div>

     </div>
     <hr/>
     <p className="copyright">By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies.
         All trademarks are properties of their respective owners. 2008-2022 © Zomato™ Ltd. All rights reserved.</p>
   </div>
   </>
  )
}

export default Footer