import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Transform from "./components/Transform";
import Standout from "./components/Standout";
import Gallery from "./components/Gallery";
import Testimonial from "./components/Testimonial";
import GalleryB from "./components/GalleryB";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Header />
      <Transform />
      <Standout />
      <Gallery />
      <Testimonial />
      <GalleryB />
      <Footer />
    </div>
  );
}

export default App;
