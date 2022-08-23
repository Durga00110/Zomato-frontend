import Home from './Components/Home/Home';
import Rsetaurantdetails from './Components/RestauratDetails/Rsetaurantdetails';
import {
  Routes,
  Route
} from "react-router-dom"
import Filter from './Components/RestauratDetails/Filter';

function App() {
  return (
   <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/details/:rName' element={<Rsetaurantdetails/>}/>  
      <Route path='/filter' element={<Filter/>}></Route>
   </Routes>
  );
}

export default App;
