import React,{useState,useEffect} from 'react'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import '../../Custom/Filter.css'
import {Link} from "react-router-dom"




export default function Filter() {

    //using React hooks state
    const [restaurant, setrestaurant] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const[pageCount,setPageCount]=useState(0)
    const [restaurantList, setRestaurantList] = useState([])
 
    //class base state
    const[filter,setFilter]=useState({
        city_id:'',
        cuisine:[],
        lcost:'',
        hcost:'',
        sort:1
    })

    //--------------------------------------create one constant for header in post method-------------------------------
    const requestOptions={
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(filter)
    }

  //---------------------------------------call API for filter,cuisene,sort and check uncheck--------------------------
  useEffect(() => {
      fetch(`https://zomato-server-mdurgarao.herokuapp.com/restaurant/filter/${currentPage}`,requestOptions)
       .then(response=>response.json())
       .then(data => {
            setRestaurantList(data.data)
            setPageCount(Math.ceil(data.totalRecords/2))
       })
      }
  , [filter,currentPage])

    //------------------------------------------------fetch location api------------------------------------------------
   useEffect(() => {
    fetch("https://zomato-server-mdurgarao.herokuapp.com/location", { method: "GET" })
    .then((res) => res.json())
    .then((data) => setrestaurant( data.data ));
   }, [])
   
   //--------------------onchane of fetch(Location) data from restaurant api to set the  setstate to render in UI---------------------
   const fetchRestaurants = (event) => {
    setFilter({...filter, city_id:event.target.value})
   };

  //using class base method fetch api of location data
  let locationoptions = restaurant && restaurant.map((item) => {
      return (
        <option key={item.name} value={item.city_id}>
            {item.name}
        </option>
        );
      });

  
    // -----------------------------------------for update the cuisine----------------------------------------------------
    const handleCuisineChange=(event)=>{
        if(event.target.checked)
          filter.cuisine.push(event.target.name)
        else
          {
              let index= filter.cuisine.indexOf(event.target.name)
              if(index >-1)
              filter.cuisine.splice(index,1)
          }  
       setFilter({...filter})

    }

    //-------------------------------------------------------costchange---------------------------------------------------
    const handleCostChange=(lcost,hcost)=>{
        filter.lcost=lcost;
        filter.hcost=hcost;
        setFilter({...filter})
    }

    //----------------------------------------------------------------sort----------------------------------------------
    const handleSort=(s)=>{
      filter.sort=s;
      setFilter({...filter})
    }

    //-----------------------------------------------------------pagination------------------------------------------
   const paginationItems=[]
   for(let i=1;i<=pageCount;i++){
       paginationItems[i]= <a href="#"  onClick={()=>setCurrentPage(i)}>{i}</a>
    }

   //--------------------------------------------button increment and decrement ---------------------------------------
   const drecement = ()=>{    
    setCurrentPage(currentPage-1)
    
   }
   const increment = ()=>{
    setCurrentPage(currentPage+1)
   }
  
    return (
              <div>
                <Header/>
               <div id="myId" className="heading-filter">Breakfast Places in Delhi</div>
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-sm-3 col-md-3 col-lg-3">
                            <div className="filter-options">
                                <span className="glyphicon glyphicon-th-list toggle-span" data-toggle="collapse"
                                    data-target="#demo"></span>
                                <div id="demo" className="collapse show">
                                    <div className="filter-heading">Filters</div>
                                    <div className="Select-Location">Select Location</div>
{/*--------------------------------------- fetch restaurants details--------------------------------------------------- */}
                                    <select className="Filterselect" onChange={fetchRestaurants} >
                                        <option value={0} disabled>Select</option>
                                        {locationoptions}
                                    </select> 

                                    <div className="Cuisine">Cuisine</div>
                                    <div>
                                        <input type="checkbox" name="North Indian"  onChange={(e)=>handleCuisineChange(e)}/>
                                        <span className="checkbox-items">North Indian</span>
                                    </div>
                                    <div>
                                        <input type="checkbox" name="South Indian" onChange={(e)=>handleCuisineChange(e)} />
                                        <span className="checkbox-items">South Indian</span>
                                    </div>
                                    <div>
                                        <input type="checkbox" name="Chineese"  onChange={(e)=>handleCuisineChange(e)}/>
                                        <span className="checkbox-items">Chineese</span>
                                    </div>
                                    <div>
                                        <input type="checkbox" name="Fast Food" onChange={(e)=>handleCuisineChange(e)}/>
                                        <span className="checkbox-items">Fast Food</span>
                                    </div>
                                    <div>
                                        <input type="checkbox" name="Street Food" onChange={(e)=>handleCuisineChange(e)} />
                                        <span className="checkbox-items">Street Food</span>
                                    </div>
                                    <div className="Cuisine">Cost For Two</div>
                                    <div>
                                        <input type="radio" name="cost" onChange={()=>handleCostChange(1,500)} />
                                        <span className="checkbox-items">Less than &#8377; 500</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="cost" onChange={()=>handleCostChange(500,1000)}/>
                                        <span className="checkbox-items">&#8377; 500 to &#8377; 1000</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="cost" onChange={()=>handleCostChange(1000,1500)} />
                                        <span className="checkbox-items">&#8377; 1000 to &#8377; 1500</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="cost" onChange={()=>handleCostChange(1500,2000)} />
                                        <span className="checkbox-items">&#8377; 1500 to &#8377; 2000</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="cost" onChange={()=>handleCostChange(2000,10000)} />
                                        <span className="checkbox-items">&#8377; 2000 +</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="cost"  onChange={()=>handleCostChange(1,10000)}/>
                                        <span className="checkbox-items">All</span>
                                    </div>
                                    <div className="Cuisine">Sort</div>
                                    <div>
                                        <input type="radio" name="sort" checked={filter.sort===1} onChange={()=>handleSort(1)} />
                                        <span className="checkbox-items">Price low to high</span>
                                    </div>
                                    <div>
                                        <input type="radio" name="sort" checked={filter.sort===-1} onChange={()=>handleSort(-1)}/>
                                        <span className="checkbox-items">Price high to low</span> 
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                            <div className="col-sm-9 col-md-9 col-lg-9 scroll">
                             {
                                 restaurantList.length > 0 ? restaurantList.map((item)=>
                                 <div className="Item" key={item.name} >
                                 <div className="row pl-1">
                                     <div className="col-sm-4 col-md-4 col-lg-4 filterimage">
                                         <img className="img"  src={item.thumb} alt="iamge" />
                                     </div>
                                     <div className="col-sm-8 col-md-8 col-lg-8">
                                        <Link to={`/details/${item.name}`}><div className="rest-name">{item.name}</div></Link>
                                         <div className="res-location">{item.locality}</div>
                                         <div className="rest-address">{item.city_name}</div>
                                     </div>
                                 </div>
                                 <hr />
                                 <div className="row padding-left">
                                     <div className="col-sm-12 col-md-12 col-lg-12">
                                         <div className="rest-address">CUISINES : {item.Cuisine.length && item.Cuisine.map((item)=> item.name+' ')}</div>
                                         <div className="rest-address">COST FOR TWO : {item.cost} </div>
                                     </div>
                                 </div>
                             </div>
/*-----------------------if there is no result by filter i set the data to no data found -------------------------------*/
                                 ):<div className="noData"> No Data Found</div>
                             }   
                            </div>
                            <div>
{/*------------------------------------ apply pagination and its logic------------------------------------------------ */}
                            <div className="pagination">
                            {currentPage !=1 ? <a href="#" id='decrement'onClick={drecement}>&laquo;</a>: null}
                                {paginationItems}
                            {currentPage != pageCount ? <a href="#" id='increment' onClick={increment} >&raquo;</a> : null}
                            </div>
                            </div>   
                    </div>
                 </div>
{/* ---------------------------------here i add footer component -----------------------------------------------------*/}
                <Footer/>
                <br></br>
            </div >
    )
}