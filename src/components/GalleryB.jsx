import React from "react";
import imgMilk from "../assets/desktop/image-gallery-milkbottles.jpg";
import imgCone from "../assets/desktop/image-gallery-cone.jpg";
import imgSugar from "../assets/desktop/image-gallery-sugarcubes.jpg";
import imgOran from "../assets/desktop/image-gallery-orange.jpg";

function GalleryB() {
  return (
<div className="w-full md:grid md:grid-cols-4 flex flex-wrap md:gap-0 gap-0">

 
  <div className="w-1/2 h-[200px] md:w-full md:h-[550px]">
    <img src={imgMilk} alt="milk" className="w-full h-full object-cover" />
  </div>

 
  <div className="w-1/2 h-[200px] md:w-full md:h-[550px]">
    <img src={imgOran} alt="orange" className="w-full h-full object-cover" />
  </div>


  <div className="w-1/2 h-[200px] md:w-full md:h-[550px]">
    <img src={imgCone} alt="cone" className="w-full h-full object-cover" />
  </div>

 
  <div className="w-1/2 h-[200px] md:w-full md:h-[550px]">
    <img src={imgSugar} alt="blocks" className="w-full h-full object-cover" />
  </div>

</div>
  );
}

export default GalleryB;
