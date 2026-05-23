let div1 = document.querySelector(".div1")
let div2 = document.querySelector(".div2")
let div3 = document.querySelector(".div3")
let div4 = document.querySelector(".div4")
let span1 = document.querySelector(".span1")
let span2 = document.querySelector(".span2")
let span3 = document.querySelector(".span3")


let divs = [div1, div2, div3, div4];
let spans = [span1, span2, span3];
let currentIndex = 0;
 
        divs[currentIndex].style.borderColor = "red"
    
function next() {
   
    if (currentIndex < divs.length) {
        divs[currentIndex].style.borderColor = "red";

        if (spans[currentIndex]) {
            spans[currentIndex].style.backgroundColor = "red";
            spans[currentIndex].style.color = "white";
        }

        currentIndex++;
    }
}





function prev(){
   currentIndex = 0;

    divs.forEach(d => {
        d.style.borderColor = "lightgray";
    });

    spans.forEach(s => {
        s.style.backgroundColor = "wheat";
        s.style.color = "wheat";
        divs[currentIndex].style.borderColor = "red"
    });

}
























