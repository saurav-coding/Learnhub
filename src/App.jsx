// function App(){
//   return( 
//     <div>

// const { useEffect } = require("react");

//       <h1>My first react </h1>
//        <button onclick="hii()">Mujhe Dabao</button>

//        <p>Hello this is react in javascript</p>
//        <p>Hii this is javascript</p>
//        <p>Heyy this is javascript</p>
//        <p>Hii i am Saurav</p>
//        <p>Hello i am Saurav</p>
//        <p>Heyy i am saurav</p>
       
//     </div>
//   )
// }

// export default App; 

// const greeting="hii"
// function App(){
//   return(
//     <h1>Namaste{greeting}</h1>
//   )
// }

// export default App;

// const name = "Saurav";
// const age = 18;
//const city = "Fridabad";
//const salary = 20;

//function App() {
//  return (
   // <div>
    //  <h1>Name ij {name}</h1>
   //   <h1>Age ij {age}</h1>
   //   <h1>City ij {city}</h1>
   //   <h1>monthly payout Rs {salary}</h1>
   // </div>
  //);
//}

//export default App;


//  function Header() {      
//    return (
//      <h1>.</h1>
//    );
//  }

//  function Main() {
//    return (
//      <p>...</p>
//    );
//  }

//  function Footer() {
//    return (
//      <h3>Goodnight@2026</h3>
//    );
//  }

//  function App() {
//    return (
//      <div>
//        <Header />  
//        <Main />
//        <Footer />
//      </div>
//    );
//  }

//  export default App;


// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Home from "./Home";
// import About from "./About";
// import Contact from "./Contact";

// function App() {
//   return (
//     <BrowserRouter>
//       <h1>My First SPA</h1>

//       <Link to="/">Home</Link> |{" "}
//       <Link to="/about">About</Link> |{" "}
//       <Link to="/contact">Contact</Link>

//       <hr />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// function Welcome(props) {
//   return <h1>Hello {props.name}</h1>;
// }

// function App() {
//   return <Welcome name="User" />;
// }

// export default App;

// import Parent from "./Parent";
// function Parent({ name, age }) {
//   return (
//    <div>
//       <h1>Name {name}</h1>
//       <p>Age {age}</p>
//     </div>
//   );
// }


//  function App() {
//    return(
    
//       <Parent name=": Rohan Ravinder Singh Rawat " age={19} />
    
//   );

//   }

// export default App;


// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(10);

//   return (
//     <>
//       <h1>{count}</h1>

//       <button onClick={() => setCount(count - 1)}>
//         -
//       </button>
//     </>
//   );
// }

// export default App;

// i

// function App() {

//   let marks = 70;

//   return (
//     <>
//       {marks >= 33 ? <h1>Pass</h1> : <h1>Fail</h1>}
//     </>

//   );
// }

// export default App;

// function app() {
//   const name = "heyy" ;


//   const hii = () => {
//     alert("hello" + name);
  
//   }

// }


// function App() {
//   const greet = (name) => {
//     alert(`Hello ${name}`);
//   };

//   return (
//     <button onClick={() => greet("John")}>
//       Greet
//     </button>
//   );
// }

// export default App;



// import {useState} from "react";

// function App()  {
//   const [name, setName] = useState("");

//   const handleChange = (event) =>  {
//     setName(event.target.value);
//   };
  
//   return (
//     <input 
//     type = "text"
//     value= {name}
//     onChange= {handleChange}
//     />
//   );
// }

// export default App;


// function App()  {
//   const greet = (name) => {
//     alert (`Hello ${name}`);
//   };

//   return (
//     <button onClick={()=> greet("saurav")} >
//       Greet
//     </button>
//   );
// }

// export default App;



// function App()  {
//   const veggies = ["brinjal", "cauliflower", "potato"];
  
//   return (

//     <ul>
//       {veggies.map((veggies)=> (
//         <li>{veggies}</li>
//       ))
      
//       }

//     </ul>
//   );
// }

// export default App;


// function App()  {
//    const names = ["Saurav", "Luckshay", "Rabindra"];
  
//    return (

//     <ul>
//        {names.map((names)=> (
//          <li>{names}</li>
//        ))
      
//        }

//      </ul>
//    );
// }

// export default App;


// function App() {
//   const names = [
//     {
//       name1: "Saurav",
//       name2: "Prem",
//       name3: "&",
//       name4: "Rabindra",
//       name5: "Are Best-friends"
//     }
//   ];

//   return(
//    <>
//       {names.map((person, index) => (
//         <ul key={index}>

//           <li>{person.name2}</li>
//           <li>{person.name3}</li>
//           <li>{person.name4}</li>
//           <li>{person.name5}</li>

//         </ul>

//       ))}
//     </>
//   );
// }

// export default App;


// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Projects from "./components/Projects";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <About />
//       <Projects />
//     </>
//   );
// }

// export default App;



// import "./App.css";

// function App() {
//   return (
//     <div class="container">

//       <h1>Shaaping Lishhtt</h1>
//       <div class="card">


//         <img src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-II9812-100_1.jpg?rnd=20200526195200&tr=w-900" alt="photu"
//         width={250} />

//         <h2>Nike Running jootaa</h2>

//         <p>
//           ~Out of budget shoes for men and women both.
//         </p>

//         <h3>₹12,999</h3>

     
//       </div>

//       <div class="card">

//         <img src="https://www.dotandkey.com/cdn/shop/files/PO_34ce8a4e-f1a9-4738-91ae-61c03629c69c.jpg?v=1771414406&width=700" alt="photu" width={250}/>

//         <h2>Dot&Key Watermelon FaceWash
//           620g
//         </h2>

//         <p>
//           Ameero wala faceWash for men and women both.
//         </p>

//         <h3>₹699</h3>

//       </div>

//       <div class="card">

//         <img src="https://alephindia.in/images/isi/rubber-hawai-chappal-is-10702-1992.webp" alt="chappal" width={250} />

//         <h2>White Chappal</h2>

//         <p>
//           White beautiful chappal for Boiss
//         </p>

//       </div>

//      <div class="card">

//       <img src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/091058/01/fnd/IND/fmt/png/Leather-Plain-Bi-Fold-Wallet" alt="Wallet" width={250} />
         
//          <h2>Puma Wallet</h2>

//          <p>
//           Puma Wallet for Ameer Boiss
//          </p>

//      </div>

//     </div>
//   );
// }

// export default App;


// import { useEffect } from "react";

// function App()  {

//   useEffect(() =>{
//     console.log("Hello");
//   }, []);

//   return <h1>Hello react</h1>;
// }

// export default App;

// import {useState} from "react";

// function App() {
//   const [name, setName] = useState("");

//   return(
//     <div>
//       <h2>Controlled Component</h2>

//       <input type="text"
//       placeholder="Enter Your Name"
//       value={name}
//       onChange={(e)=> setName(e.target.value)} />

//       <h3>Hello {name}</h3>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("Saurav");

//   return (
//     <div>
//       <h2>{name}</h2>

//       <button onClick={() => setName("Brohan")}>
//         Change Name
//       </button>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [note, setNote] = useState("");

//   return (
//     <div>
//       <h2>Notes App</h2>

//       <input
//         type="text"
//         placeholder="Enter Note"
//         value={note}
//         onChange={(e) => setNote(e.target.value)}
//       />

//       <p>{note}</p>
//     </div>
//   );
// }

// export default App;


// function App()  {
//      const [users, setUsers] = useState([]);

//      useEffect(() =>  {
//       fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json));
//      }, []);

//      return(
//       <div>
//         <h2>User List</h2>

//         {users.map((user) => (
          
//         <p key = {user.id}> {user.name} </p>
//         ))}
//       </div>
//      );

// }

// export default App;  



// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(response => response.json())
//       .then(data => setUsers(data));
//   }, []);

//   return (
//     <div>
//       <h2>User List</h2>

//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;  


// import { useState, useEffect } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => setUsers(data));
//   }, []);

//   return (
//     <div>
//       <h2>User List</h2>

//       {users.map((user) => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;


// import "./App.css";
// import Collection from "./Collection";

// function App() {
//   return (
//      <div>
      
//         <Collection/>
        
//    </div>
//   );

// }

// export default App;



// import { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((response) => response.json())
//       .then((data) => setProducts(data));
//   }, []);

//   return (
//     <div className="container">
//       <h1>Product Catalog</h1>

//       <div className="cards">
//         {products.map((product) => (
//           <div className="card" key={product.id}>

//             <img src={product.image} alt={product.title} />

//             <h3>{product.title}</h3>

//             <p className="price">${product.price}</p>

//             <p>{product.category}</p>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [loading, setLoading] = useState(false);

//   const handleClick = () => {
//     setLoading(true);

//     setTimeout(() => {
//       setLoading(false);
//     }, 3000);
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>
//         {loading ? "Loading..." : "Submit"}
//       </button>
//     </div>
//   );
// }

// export default App;


// function App() {
//   return (


//     
      
//  <div>
//       <h2>Choose your hobbies</h2>

//       <input type="radio" /> Reading
//       <br />

//       <input type="checkbox" /> Music
//       <br />

//       <input type="checkbox" /> Gaming
//     </div>
    
//   );

// }

// export default App; 

// function App() {
//   return (
//     <div>
//       <h2>Choose your hobbies</h2>

//       <select>
//         <option>Reading</option>
//         <option>Mujic</option>
//         <option>Gaming</option>
//       </select>
//     </div>
//   );
// }

// export default App;

// import axios from "axios";

// function App() {
//   axios.get("https://jsonplaceholder.typicode.com/users")
//     .then((response) => {
//       console.log(response.data);
//     });

//   return (
//     <div>
//       <h2>Axios Example</h2>
//     </div>
//   );
// }

// export default App; 


// 

// import { useEffect, useState } from "react";
// import "./App.css";
// import ProductCard from "./components/ProductCard";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products")
//       .then((response) => response.json())
//       .then((data) => {
//         setProducts(data.products);
//         setLoading(false);
//       })
//       .catch((error) => {
//         console.log(error);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="app">

//       <h1>My E-Commerce Store</h1>

//       {loading && <p className="loading">Loading Products...</p>}

//       <div className="products">
//         {products.map((product) => (
//           <ProductCard
//             key={product.id}
//             name={product.title}
//             price={product.price}
//             image={product.thumbnail}
//             onBuy={() => setSelectedProduct(product)}
//           />
//         ))}
//       </div>

//       {selectedProduct && (
//         <div className="details">

//           <button
//             className="close-btn"
//             onClick={() => setSelectedProduct(null)}
//           >
//             X
//           </button>

//           <img
//             src={selectedProduct.thumbnail}
//             alt={selectedProduct.title}
//           />

//           <div className="details-content">
//             <h2>{selectedProduct.title}</h2>

//             <p className="description">
//               {selectedProduct.description}
//             </p>

//             <p>
//               <b>Price:</b> ${selectedProduct.price}
//             </p>

//             <p>
//               <b>Brand:</b> {selectedProduct.brand}
//             </p>

//             <p>
//               <b>Category:</b> {selectedProduct.category}
//             </p>

//             <p>
//               <b>Rating:</b> ⭐ {selectedProduct.rating}
//             </p>

//             <button
//               className="cart-btn"
//               onClick={() => alert("Product added to cart!")}
//             >
//               Add to Cart
//             </button>
//           </div>

//         </div>
//       )}

//     </div>
//   );
// }

// export default App;


// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [movies, setMovies] = useState([]);
//   const [search, setSearch] = useState("");
//   const [genre, setGenre] = useState("All");
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://api.tvmaze.com/shows")
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Failed to fetch movies");
//         }

//         return response.json();
//       })
//       .then((data) => {
//         setMovies(data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError("Something went wrong. Please try again.");
//         setLoading(false);
//       });
//   }, []);

//   const genres = [
//     "All",
//     ...new Set(movies.flatMap((movie) => movie.genres)),
//   ];

//   const filteredMovies = movies.filter((movie) => {
//     const matchesSearch = movie.name
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesGenre =
//       genre === "All" || movie.genres.includes(genre);

//     return matchesSearch && matchesGenre;
//   });

//   if (loading) {
//     return (
//       <div className="loading-screen">
//         <div className="loader"></div>
//         <h2>Loading Movies...</h2>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="error-screen">
//         <h2>❌ {error}</h2>
//         <button onClick={() => window.location.reload()}>
//           Try Again
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="app">

//       {/* NAVBAR */}
//       <nav className="navbar">
//         <div className="logo">
//           🎬 <span>MovieExplorer</span>
//         </div>

//         <p>Discover your next favorite show</p>
//       </nav>

//       {/* HERO */}
//       <section className="hero">
//         <div>
//           <h1>Explore Amazing Movies & Shows</h1>

//           <p>
//             Search through hundreds of movies and discover
//             something new to watch.
//           </p>

//           <div className="search-box">
//             🔍
//             <input
//               type="text"
//               placeholder="Search movies..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>
//       </section>

//       {/* FILTER */}
//       <div className="filter-section">
//         <h2>Browse Movies</h2>

//         <div className="genres">
//           {genres.slice(0, 10).map((item) => (
//             <button
//               key={item}
//               className={genre === item ? "active" : ""}
//               onClick={() => setGenre(item)}
//             >
//               {item}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* MOVIES */}
//       <main className="movie-container">

//         {filteredMovies.length === 0 ? (
//           <div className="no-results">
//             <h2>😕 No movies found</h2>
//             <p>Try another search or genre.</p>
//           </div>
//         ) : (
//           filteredMovies.map((movie) => (
//             <div
//               className="movie-card"
//               key={movie.id}
//               onClick={() => setSelectedMovie(movie)}
//             >
//               <div className="poster">
//                 <img
//                   src={
//                     movie.image
//                       ? movie.image.original
//                       : "https://via.placeholder.com/300x400"
//                   }
//                   alt={movie.name}
//                 />

//                 <div className="rating">
//                   ⭐ {movie.rating.average || "N/A"}
//                 </div>
//               </div>

//               <div className="movie-info">
//                 <h3>{movie.name}</h3>

//                 <p>
//                   {movie.genres.length > 0
//                     ? movie.genres.slice(0, 2).join(" • ")
//                     : "Unknown Genre"}
//                 </p>

//                 <button>View Details →</button>
//               </div>
//             </div>
//           ))
//         )}

//       </main>

//       {/* DETAILS MODAL */}
//       {selectedMovie && (
//         <div
//           className="modal"
//           onClick={() => setSelectedMovie(null)}
//         >
//           <div
//             className="modal-content"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <button
//               className="close-btn"
//               onClick={() => setSelectedMovie(null)}
//             >
//               ✕
//             </button>

//             <div className="details">

//               <img
//                 src={
//                   selectedMovie.image
//                     ? selectedMovie.image.original
//                     : "https://via.placeholder.com/300x400"
//                 }
//                 alt={selectedMovie.name}
//               />

//               <div className="details-info">

//                 <h1>{selectedMovie.name}</h1>

//                 <div className="details-meta">
//                   <span>
//                     ⭐ {selectedMovie.rating.average || "N/A"}
//                   </span>

//                   <span>
//                     📅 {selectedMovie.premiered || "N/A"}
//                   </span>
//                 </div>

//                 <p className="genres-text">
//                   {selectedMovie.genres.length > 0
//                     ? selectedMovie.genres.join(" • ")
//                     : "No genres available"}
//                 </p>

//                 <div
//                   className="summary"
//                   dangerouslySetInnerHTML={{
//                     __html:
//                       selectedMovie.summary ||
//                       "No summary available.",
//                   }}
//                 />

//                 {selectedMovie.officialSite && (
//                   <a
//                     href={selectedMovie.officialSite}
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     <button className="official-btn">
//                       Visit Official Website ↗
//                     </button>
//                   </a>
//                 )}

//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* FOOTER */}
//       <footer>
//         <h3>🎬 MovieExplorer</h3>
//         <p>Built with React & TVMaze API</p>
//         <p>© 2026 MovieExplorer</p>
//       </footer>

//     </div>
//   );
// }

// export default App;


// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [workouts, setWorkouts] = useState([
//     {
//       id: 1,
//       name: "Push Ups",
//       sets: 3,
//       reps: 15,
//       level: "Beginner",
//     },
//     {
//       id: 2,
//       name: "Squats",
//       sets: 3,
//       reps: 20,
//       level: "Beginner",
//     },
//     {
//       id: 3,
//       name: "Plank",
//       sets: 3,
//       reps: 30,
//       level: "Easy",
//     },
//   ]);

//   const [completed, setCompleted] = useState([]);

//   const completeWorkout = (id) => {
//     if (!completed.includes(id)) {
//       setCompleted([...completed, id]);
//     }
//   };

//   const deleteWorkout = (id) => {
//     setWorkouts(workouts.filter((workout) => workout.id !== id));
//     setCompleted(completed.filter((item) => item !== id));
//   };

//   return (
//     <div className="app">

//       {/* Navbar */}
//       <nav className="navbar">
//         <h2>FitTrack</h2>

//         <div className="nav-links">
//           <a href="#home">Home</a>
//           <a href="#workouts">Workouts</a>
//           <a href="#progress">Progress</a>
//         </div>
//       </nav>

//       {/* Hero */}
//       <section className="hero" id="home">
//         <div>
//           <p className="small-title">YOUR FITNESS JOURNEY</p>

//           <h1>
//             Build a stronger
//             <span> version of yourself.</span>
//           </h1>

//           <p>
//             Track your workouts, stay consistent and reach your fitness goals.
//           </p>

//           <a href="#workouts">
//             <button>Start Workout</button>
//           </a>
//         </div>

//         <div className="hero-box">
//           💪
//         </div>
//       </section>

//       {/* Stats */}
//       <section className="stats">

//         <div className="stat-card">
//           <h3>{workouts.length}</h3>
//           <p>Workouts</p>
//         </div>

//         <div className="stat-card">
//           <h3>{completed.length}</h3>
//           <p>Completed</p>
//         </div>

//         <div className="stat-card">
//           <h3>320</h3>
//           <p>Calories</p>
//         </div>

//         <div className="stat-card">
//           <h3>5</h3>
//           <p>Day Streak</p>
//         </div>

//       </section>

//       {/* Workouts */}
//       <section className="workouts" id="workouts">

//         <div className="section-heading">
//           <div>
//             <p className="small-title">TODAY'S PLAN</p>
//             <h2>My Workouts</h2>
//           </div>

//           <span>
//             {completed.length}/{workouts.length} Completed
//           </span>
//         </div>

//         <div className="workout-container">

//           {workouts.map((workout) => (

//             <div className="workout-card" key={workout.id}>

//               <div className="workout-icon">
//                 🏋️
//               </div>

//               <div className="workout-info">

//                 <h3>{workout.name}</h3>

//                 <p>
//                   {workout.sets} Sets × {workout.reps} Reps
//                 </p>

//                 <small>{workout.level}</small>

//               </div>

//               <div className="workout-buttons">

//                 <button
//                   className="complete-btn"
//                   onClick={() => completeWorkout(workout.id)}
//                 >
//                   {completed.includes(workout.id)
//                     ? "Completed"
//                     : "Complete"}
//                 </button>

//                 <button
//                   className="delete-btn"
//                   onClick={() => deleteWorkout(workout.id)}
//                 >
//                   Delete
//                 </button>

//               </div>

//             </div>

//           ))}

//         </div>

//       </section>

//       {/* Progress */}
//       <section className="progress" id="progress">

//         <p className="small-title">YOUR PROGRESS</p>

//         <h2>Weekly Progress</h2>

//         <div className="progress-box">

//           <div className="progress-info">
//             <span>Workouts completed</span>
//             <strong>
//               {completed.length}/{workouts.length}
//             </strong>
//           </div>

//           <div className="progress-bar">
//             <div
//               style={{
//                 width:
//                   workouts.length === 0
//                     ? "0%"
//                     : `${(completed.length / workouts.length) * 100}%`,
//               }}
//             ></div>
//           </div>

//         </div>

//       </section>

//       <footer>
//         <p>© 2026 FitTrack | Stay Consistent 💪</p>
//       </footer>

//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import "./App.css";

function App() {
  const courses = [
    {
      id: 1,
      title: "Complete JavaScript Course",
      category: "Programming",
      instructor: "John Smith",
      lessons: 24,
      level: "Beginner",
      icon: "💻",
    },
    {
      id: 2,
      title: "React for Beginners",
      category: "Programming",
      instructor: "Sarah Wilson",
      lessons: 18,
      level: "Beginner",
      icon: "⚛️",
    },
    {
      id: 3,
      title: "UI/UX Design Basics",
      category: "Design",
      instructor: "Alex Brown",
      lessons: 15,
      level: "Beginner",
      icon: "🎨",
    },
    {
      id: 4,
      title: "Digital Marketing",
      category: "Marketing",
      instructor: "Mike Johnson",
      lessons: 20,
      level: "Intermediate",
      icon: "📱",
    },
    {
      id: 5,
      title: "Python Programming",
      category: "Programming",
      instructor: "David Lee",
      lessons: 30,
      level: "Beginner",
      icon: "🐍",
    },
    {
      id: 6,
      title: "Graphic Design",
      category: "Design",
      instructor: "Emma Davis",
      lessons: 12,
      level: "Beginner",
      icon: "🖌️",
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [enrolled, setEnrolled] = useState([]);

  const categories = ["All", "Programming", "Design", "Marketing"];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  const enrollCourse = (id) => {
    if (!enrolled.includes(id)) {
      setEnrolled([...enrolled, id]);
    }
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2>LearnHub</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">LEARN. GROW. SUCCEED.</p>

          <h1>
            Learn new skills.
            <span> Build your future.</span>
          </h1>

          <p>
            Explore practical courses and learn skills that can help
            you grow in your career.
          </p>

          <a href="#courses">
            <button className="hero-btn">Explore Courses</button>
          </a>
        </div>

        <div className="hero-card">
          <div>📚</div>
          <h3>Start Learning Today</h3>
          <p>Learn at your own pace.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">

        <div className="stat">
          <h2>50+</h2>
          <p>Courses</p>
        </div>

        <div className="stat">
          <h2>10K+</h2>
          <p>Students</p>
        </div>

        <div className="stat">
          <h2>20+</h2>
          <p>Instructors</p>
        </div>

        <div className="stat">
          <h2>4.8</h2>
          <p>Average Rating</p>
        </div>

      </section>

      {/* Courses */}
      <section className="courses-section" id="courses">

        <div className="section-title">
          <p className="small-title">EXPLORE COURSES</p>
          <h2>Popular Courses</h2>
        </div>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        <div className="course-container">

          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (

              <div className="course-card" key={course.id}>

                <div className="course-image">
                  {course.icon}
                </div>

                <div className="course-content">

                  <span className="course-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="instructor">
                    By {course.instructor}
                  </p>

                  <div className="course-info">
                    <span>📖 {course.lessons} Lessons</span>
                    <span>⭐ 4.8</span>
                  </div>

                  <div className="course-bottom">

                    <span>{course.level}</span>

                    <button
                      onClick={() => enrollCourse(course.id)}
                      className={
                        enrolled.includes(course.id)
                          ? "enrolled"
                          : ""
                      }
                    >
                      {enrolled.includes(course.id)
                        ? "Enrolled"
                        : "Enroll"}
                    </button>

                  </div>

                </div>

              </div>

            ))
          ) : (
            <p className="no-course">
              No courses found.
            </p>
          )}

        </div>

      </section>

      {/* Learning Progress */}
      <section className="progress-section">

        <div>
          <p className="small-title">MY LEARNING</p>
          <h2>Keep Learning</h2>
          <p>
            You have enrolled in {enrolled.length} course
            {enrolled.length !== 1 ? "s" : ""}.
          </p>
        </div>

        <div className="progress-circle">
          {enrolled.length}
        </div>

      </section>

      {/* About */}
      <section className="about" id="about">

        <p className="small-title">WHY LEARNHUB?</p>

        <h2>Learn skills that matter.</h2>

        <p>
          LearnHub makes online learning simple. Choose a course,
          enroll and learn at your own pace.
        </p>

      </section>

      {/* Footer */}
      <footer>
        <h3>LearnHub</h3>
        <p>Learn today. Grow tomorrow.</p>
      </footer>

    </div>
  );
}

export default App;