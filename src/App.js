import axios from 'axios';
import './App.css';
import { useState } from "react";
import countries from './countries';

function App() {
    const [loader, setLoader] = useState(false);
    const [countryName, setCountryName] = useState("");
    const [cards, setCards] = useState([
    // {
    //   country: "Pakistan",
    //   probability: 0.45,
    //   flag: "https://flagcdn.com/256x192/pk.png"
    // },
    // {
    //   country: "Azerbaijan",
    //   probability: 0.30,
    //   flag: "https://flagcdn.com/256x192/az.png"
    // },
    // {
    //   country: "USA",
    //   probability: 0.15,
    //   flag: "https://flagcdn.com/256x192/us.png"
    // }
  ]);

  const formSubmitHandler = (e) => {
    e.preventDefault();
    if(countryName){
      try {
        setLoader(true);
          axios.get(`https://api.nationalize.io/?name=${countryName}`).then((response) => {
          // console.log(response.data)
            if(response.data){
              setCards(response.data.country);
              setLoader(false);
              setCountryName("");
            }
        })
      } catch (error) {
        console.log("Error Found", error)
        setLoader(false)
        alert("An Error occured")
      }
    }else{
      alert("Enter Value First")
    }
    console.log(countryName);
  }
  return (
    <div className="App">
      <div className='main'>
        <div className='name-cont'>
          {
            loader && (
              <div className='loader-overlay'>
            <div class="spinner">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            ) 
          }
          <h1>Name Scope</h1>
          <div className='container'>
            <form onSubmit={formSubmitHandler} >
              <input type='text' placeholder='Enter your Name' value={countryName} onChange={(e) => setCountryName(e.target.value)} ></input> 
              <button>Search your Country</button>
            </form>
          </div>
        </div>
        <div className='cards'>
          {cards.map((card, index) => (
            <div className='card' key={index}>
              <img src={`https://flagcdn.com/256x192/${card.country_id.toLowerCase()}.png`} alt='Flag'></img>
              <h4>Country : {countries[card.country_id.toLowerCase()]}</h4> 
              <h4>Probability : {card.probability.toFixed(2)}</h4>
            </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;