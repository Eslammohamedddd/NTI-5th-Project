let navlink = document.querySelectorAll(".nav-link");

navlink.onscroll = function(){
    if (Window.scrollY >= 800){
        let btn = document.createElement("button");
        let text = document.createTextNode("Back");
        btn.appendChild(text);
        document.body.appendChild(btn);
        btn.style.position = "fixed";
        btn.style.bottom = "20px";
        btn.style.right = "20px";
        btn.style.backgroundColor = "#000";
        btn.style.color = "#fff";
        btn.style.border = "none";
        btn.style.padding = "10px 20px";
        btn.style.borderRadius = "5px";
        btn.style.cursor = "pointer";
        btn.style.zIndex = "1000";
        


    }
    else if (Window.scrollY < 800){
        let btn = document.querySelector("button");
        document.body.removeChild(btn);
    }
}

