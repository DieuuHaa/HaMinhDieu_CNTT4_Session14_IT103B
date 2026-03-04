const btnElement = document.querySelector("#btn");

// Cách 1
const handleClick = () => {
    console.log("Clicked");
};

//Lắng nghe sự kiện Cách 2
btnElement.onClick = () => {
    console.log("Clicked");  
};

//Cách 3 (*)
btnElement.addEventListener("click", event 
    => {
    console.log("Clicked");
});