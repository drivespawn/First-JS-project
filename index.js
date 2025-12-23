let saveEl  = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0;

function increment(){
    count+=1;
    countEl.innerText = count;
}

function save (){
    
    // saveEl.innerText+= countStr; // only prints human readable content, cant read invisible thinsg like spaces
   if(saveEl.textContent==0){
     saveEl.textContent =  count+"- ";//removes the zero from the front first element, since after that it wont just be 0
   }
   else{
     saveEl.textContent +=  count+"- ";//prints everything
   }
    countEl.textContent = 0;
    count=0; 
}

function reset(){
    count = 0;
    countEl.textContent = 0;
    saveEl.textContent = 0;
}


