import React, { useState } from 'react'
import { useEffect } from 'react';
import {useParams,Link} from 'react-router-dom'
import Modal from 'react-modal'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import Header from '../../Components/Common/Header'
import '../../Custom/HEADER.css'
import 'react-tabs/style/react-tabs.css';
import '../../Custom/Details.css'
import '../../Custom/Place-an-order.css'
import Footer from '../Common/Footer';


    Modal.setAppElement('#root')

    export default function Rsetaurantdetails() {
    // all useState hooks 
    let {rName} = useParams();
    const [restaurant, setrestaurant] = useState({})
    const [isMenuModal, setisMenuModal] = useState(false)
    const [menu, setMenu] = useState([])
    const [totalPrice, settotalPrice] = useState(0)
    // const [showPlaceOrder, setShowPlaceOrder]=useState(false);
    

   // using fetch method in useeffect we get location by id in backend to serve data in UI
    useEffect(() => {
      fetch(`https://zomato-server-mdurgarao.herokuapp.com/restaurant/details/${rName}`,{method:'GET'})
      .then(res=>res.json())
      .then(data=>{setrestaurant(data.data);
      })
    }, [rName])

//     useEffect(()=>{
//       const user = localStorage.getItem('Islogedin');
//       if(user){
// setShowPlaceOrder(true);
//       } else {
//         setShowPlaceOrder(false)
//       }
//     },[])


    // fetch data from backend for place an order button
    const fetchMenu = ()=>{
      fetch(`https://zomato-server-mdurgarao.herokuapp.com/menu/${rName}`,{method:'GET'})
      .then(res=>res.json())
      .then(data=>setMenu(data.data))
    }

    //calculate total orders in place an order button 
    const calculatetotalPrice = (item)=>{
        let price = totalPrice + item.itemPrice;
        settotalPrice(price)
    }

    //to revove selected item in place an order
    const  RemovePrice = (item)=>{
      let price = totalPrice - item.itemPrice;
      settotalPrice(price)
       }



    //Pay now button functionality
    const loadscript = (src)=>{
      return new Promise((resolve)=>{
          const script = document.createElement("Script")
          script.src=src;
          script.onload=()=>{
            resolve(true)
          }
          script.onerror=()=>{
            resolve(false)
          } 
          document.body.appendChild(script)
        })
      }  
       const openRazorpay = async ()=>{
      //create order in razorpay by calling api
      try{ 
      let orderData;
       orderData = await fetch('https://zomato-server-mdurgarao.herokuapp.com/pay',{method : 'POST',
        headers : { 'Content-Type' : 'application/json'},
        body:JSON.stringify({amount:totalPrice})
        }).then(res=>res.json())
  
      
    
       // open razorpay window
        const options = {
        key : 'rzp_test_K35mOxj44G7vZU',
        name : "Zomato fooddilvery app",
        amount : orderData.amount,
        currency : orderData.currency,
        order_id:orderData.id,
        prefill : {
          email : 'durga8817666164@gmail.com',
          contact : '202-555-0183'
        },
        handler:function(response){
          //call api that would save transaction in our database
           fetch('https://zomato-server-mdurgarao.herokuapp.com/pay/save',{method : 'POST',
           headers : { 'Content-Type' : 'application/json'},
           body:JSON.stringify({
           razorpay_order_id:response.razorpay_order_id,
           razorpay_payment_id: response.razorpay_payment_id,
           razorpay_signature:response.razorpay_signature,
           razorpay_amount : orderData.amount 
          })
           })
           
        }  

        
        }
          const paymentWindow = new window.Razorpay(options)
          paymentWindow.open()
        }
        catch(error){
          console.log(error);
          
        }
        } 


    // object destructuring for get the data from backend and display in UI
      const {name,thumb,cost,address,Cuisine} = restaurant;
      let cuisineList = !(Cuisine===undefined) && Cuisine.length && Cuisine.map((item)=>
      <li key={item.name}id='TABli'>{item.name}</li>)
      //tablist style
      const myOptions = {
                width: "352px",
            height: "40px",
            color: "black",
            background: "rgb(227 43 43)",
            fontWeight: "bold",
            borderRadius: "24px",
            overflow: "hidden",
      }
      
      console.log("login", window.localStorage.getItem('Isloggedin'))
    return (
    <div>
        <Header/>
        <div >
           <img id='Detailspageimage' src={thumb} height='400' width='80%' alt="" />
        </div>
        <br />
        <div className='detailsheading'>
            Restaurant : {name}
        </div>
        <br />
        <div className='detailstabs' >
           <div style={{display: "flex",position: "relative"}}>    
           <Tabs>
                <TabList style={myOptions}>
                <Tab >Overview</Tab>
                <Tab>Contact</Tab>
                <Tab>Photos</Tab>
                <Tab>Review</Tab>
                </TabList>

                <TabPanel>
                <div className='TABabout'>🏨 About the Place</div>
                <div className='TABhead'>Cuisine</div>
                  {cuisineList}
                  <div className='TABAverage'> 💰 Average Cost</div>
                  <div className='value'> &#8377;  {cost} </div>
                  <br />
                  <br />
                </TabPanel>
                <TabPanel>
                <div className='TABhead'> ☎️ Phone Number</div>
                <div className='TABvalue'> 📞 +91-1234567890</div>
                <div className='TABhead'>Restaurant:{name}</div>
                <div className='TABvalue'>📑 {address}</div>
                <br/>
                </TabPanel>
                <TabPanel>
                  <br/>
                  <div>
                  <img src={"https://upload.wikimedia.org/wikipedia/commons/6/62/Barbieri_-_ViaSophia25668.jpg"}  className='tabimage1' alt='tabimage'/>
                  <img src={"https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}  className='tabimage2' alt='tabimage'/>
                  <img src={"https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}  className='tabimage3' alt='tabimage'/>
                  <img src={"https://images.pexels.com/photos/704982/pexels-photo-704982.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}  className='tabimage4' alt='tabimage'/>
                  <img src={"https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}  className='tabimage5' alt='tabimage'/>
                  <br/>
                  <br/>
                  <hr/>
                  <p className='Adressparagraph'>{address}</p>
                  <p>Restaurants in {address}, {name}, Maharana Pratap Nagar restaurants, Best {address}, Quick Bites near me, Quick Bites in Maharana Pratap Nagar, near me, in Maharana Pratap Nagar,
                     in Bhopal, near me, in Maharana Pratap Nagar, Order food online in Maharana Pratap Nagar, Order food online in Bhopal</p>
                  <br/>
                  <br/>
                  </div>

                </TabPanel>
                <TabPanel>
                <div className='TABhead'>USER : Adam </div>
                <div className='TABvalue'>Review : ⭐⭐⭐⭐⭐</div>
                <div className='TABhead'>Restaurant : {name}</div>
                <div className='TABvalue'>Address : {address}</div>
                <p>Message : Taste was very good. i just loved it very much.</p>
                <hr/>
                <div className='TABhead'>USER : Stiven </div>
                <div className='TABvalue'>Review : ⭐⭐⭐⭐</div>
                <div className='TABhead'>Restaurant : {name}</div>
                <div className='TABvalue'>Address : {address}</div>
                <p>Message : Taste was very good. i just loved it very much.</p>
                <hr/>
                <div className='TABhead'>USER : Robert </div>
                <div className='TABvalue'>Review : ⭐⭐⭐</div>
                <div className='TABhead'>Restaurant : {name}</div>
                <div className='TABvalue'>Address : {address}</div>
                <p>Message : Taste was very good. i just loved it very much.</p>
                </TabPanel>
                </Tabs>
                 {/* here i want the place order button is only show when user is logged in */}
                 <span>
                 {window.localStorage.getItem('Isloggedin')?
                  <Link to='/filter'><button className='btn btn-light border border-dark'style={{position: "absolute",right: "312px"}}><span>
                            <img src={"https://w7.pngwing.com/pngs/403/20/png-transparent-computer-icons-filter-miscellaneous-angle-rectangle.png"} 
                            alt="" height="15px" width="auto"/></span>Filter</button>
                  </Link>:<></>}
                      {window.localStorage.getItem('Isloggedin')?
                      <button className='btn btn-danger'
                       style={{height : "40px",position: "relative",right : "126px",width : "175px"}}
                        onClick={()=>{setisMenuModal(true); fetchMenu(); }}> Place Online Order</button>:<></>}
                </span>
                </div>
               
                  
                </div>
               <div>
                  <Modal isOpen={isMenuModal} className="ReactModal__Content" >
                    <div>
                      <div className="row" >
                            
                            <div className="col-sm-9" >
                              <h2 className="Place-menu">Menu</h2>
                            </div>
                            <div className="col-sm-3 closebutton">
                               <button onClick={()=>{setisMenuModal(false)}}className='btn btn-danger close float-end'>X</button> 
                            </div>
                       </div>
                       <ul className='Place-an-Order-modal'>
                        {menu.length && menu.map((item,index)=><li  key={index}>
                          
                          <div>
                            {item.isVeg ? <span className='text-success font-weight-bold'>Veg</span> : <span className='text-danger'>Non-veg</span>}
                          </div>
                          <div className='cuisines'>{item.itemName}</div>
                          <div className='cuisines'>&#8377;{item.itemPrice}</div>
                          <div className='cuisines'>{item.itemDescription}</div>
                          <div>
                            <button className='ADD' onClick={()=>calculatetotalPrice(item)}>Add</button>
                            <button className='REMOVE Remove-itemPrice' onClick={()=>RemovePrice(item)}>Drop</button>
                          </div>
                          <br />
                        </li>)}
                       </ul>
                       <hr />
                       <span className='payNow'>
                          <h3>Total Price: {totalPrice}</h3>
                          <div>
                            <button className='btn btn-success' onClick={()=>{setisMenuModal(false);
                               loadscript('https://checkout.razorpay.com/v1/checkout.js');openRazorpay();}}>Pay Now</button> 
                            
                          </div>
                      </span>
                     </div>
                  </Modal>
               </div>
               <Footer/>   
               <br/>
    </div>
  )
}
