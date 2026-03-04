///Lấy ra nội dung của 1 thẻ  (2b)
//b1: Lấy ra phần tử đó
const headingElement = document.querySelector("#heading-1");
const heading2Element = document.querySelector("#heading-2");
const listElement=document.querySelector("#list");
const contentElement = document.querySelector("#content");
const bodyElement = document.body;
//b2: Truy cập ndung ptu
//1: trả về tất cả các ndung (kể cả ndung đã bị ẩn)
console.log("textContent: ",headingElement.textContent);
//2: trả về những gì mong đợi
console.log("innerText ",headingElement.innerText);
//3: trả về nguyên ctruc html 
console.log("innerHTML: ",headingElement.innerHTML);

//Thay đổi ndung
headingElement.textContent = "Nội dung đã được thay đổi";

heading2Element.innerText = "Nội dung  2 đã đc thay đổi";

listElement.innerHTML = "<li>Nội dung 1</li>";

//Thay đổi style
contentElement.classList.add("content");

//Xóa 
contentElement.classList.remove("text");

//thêm chế độ sáng tối
contentElement.classList.add("dark");

//Tạo 1 thẻ html= js
const divElement = document.createElement("div");
divElement.textContent = "Nội dungther div";
divElement.setAttribute("class","content");
divElement.setAttribute("id","content");
   
//Gán thẻ vừa tạo 1 vị trí cụ thể
bodyElement.append(divElement);