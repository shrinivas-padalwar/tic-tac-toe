let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true ;
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]
const resetGame = ()=>{
    turnO =true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count=0;    
    boxes.forEach((box)=>{
        box.classList.remove("blue");
        box.classList.remove("green");
    })
}
let count=0;
boxes.forEach((box) => {
    box.addEventListener("click", ()=>{
       
        console.log("Box was clicked");
        if(turnO){
        box.classList.add("blue");
            box.innerText = "O";
            turnO= false;
        }
        else{
            box.classList.add("green");
            box.innerText = "X";
            turnO = true;
        }
        box.disabled=true;
        count++;
        let isWinner = checkWinner();
        if(count===9 && (!isWinner)){
            showDraw();
        } 
    });
});
const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner=(winner)=>{
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const showDraw=()=>{
    msg.innerText = `Match was draw`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner=() => {
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val != "" && pos3Val !="") {
            if(pos1Val=== pos2Val && pos2Val === pos3Val){
                console.log("Winner");
                showWinner(pos1Val);
                return true;
            }
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click",resetGame);