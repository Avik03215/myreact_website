import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Slider from "./components/Slider";
import Banner from "./components/Banner";
import Courses from "./components/Courses";
import Registration from "./components/Registration";
import "./App.css";
function App() {
  return (
    <div className="App" style={{ backgroundColor: "#4b9f14ff" }}>
      <Navbar />
        
      <Slider/>
      {/* <Banner message="🎉 New features are live! Check them out now." />  */}
     <div>
      <main style={{  paddingTop:"0rem" , textAlign: "center" }}>
        <h1 align center>Welcome to the Website</h1>
        <p>This is the homepage content.</p>
      </main>
       <Courses/>
       </div>
       <Registration/>
      <Footer/>
       
    </div>
  );
}

export default App;
