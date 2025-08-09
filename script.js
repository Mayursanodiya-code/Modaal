const Modal = document.querySelector(".modal");
const Overlay = document.querySelector(".overlay");
//modal function jab share my profile pe click kiya toh 
function OpenModal() {
  console.log(Modal);
  //yaha par active wala call hua 
  Modal.classList.add("active");
  //ye overlay wala overlay jo samne aata hai usse overlay 
  Overlay.classList.add("overlayactive");
}

function CloseModal() {
  Modal.classList.remove("active");
  Overlay.classList.remove("overlayactive");
}
