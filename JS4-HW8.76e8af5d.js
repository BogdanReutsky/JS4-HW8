let e=document.querySelector("#bookmarkInput"),t=document.querySelector("#addBookmarkBtn"),u=document.querySelector("#bookmarkList"),n=JSON.parse(localStorage.getItem("InputValue"))||[];function o(e){u.innerHTML=e.map((e,t)=>`<li id="${t}">
    <a href="">${e}</a>
    <button type="button">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
</li>`).join("")}function a(){localStorage.setItem("InputValue",JSON.stringify(n))}o(n),t.addEventListener("click",()=>{let t=e.value;n.push(t),a(),e.value="",o(n)}),u.addEventListener("click",e=>{if("BUTTON"!==e.target.nodeName)return;let t=e.target.closest("li").id;n.splice(t,1),a(),o(n)});
//# sourceMappingURL=JS4-HW8.76e8af5d.js.map
