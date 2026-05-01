const inputEl = document.querySelector("#bookmarkInput");
const buttonEl = document.querySelector("#addBookmarkBtn");
const listEl = document.querySelector("#bookmarkList");


const STORAGE_KEY = "InputValue";


const bookArr = JSON.parse(localStorage.getItem("InputValue")) || [];
createBookItems(bookArr);


buttonEl.addEventListener("click",()=>{
    const value = inputEl.value;
    bookArr.push(value);
    savedData();
    inputEl.value = "";
    createBookItems(bookArr);
})


function createBookItems(arr){
    const item = arr.map((elem,index)=>{
        return `<li id="${index}">
    <a href="">${elem}</a>
    <button type="button">Видалити</button>
</li>`;
    }).join("");
    listEl.innerHTML = item;
}

listEl.addEventListener("click",(event)=>{

if(event.target.nodeName !== "BUTTON"){
    return
}
const li = event.target.closest("li")

const id = li.id;
bookArr.splice(id,1);
savedData();
createBookItems(bookArr);
})


function savedData(){
localStorage.setItem(STORAGE_KEY, JSON.stringify(bookArr));
}