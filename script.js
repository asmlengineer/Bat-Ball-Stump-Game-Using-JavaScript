let computerchoice;
function generateComputerChoice(){
      let randomNumber = Math.random() * 3;
     if(randomNumber > 0 && randomNumber <= 1){
        computerchoice = 'Bat';
    }
     else if(randomNumber >1 && randomNumber <= 2){
        computerchoice = 'Ball';
    }
     else{
         computerchoice = 'Stump';
    }
}    
let computerchoice1;
function generateComputerChoice1(){
    let randomNumber = Math.random() * 3;
       if(randomNumber > 0 && randomNumber <= 1){
         computerchoice1 = 'Bat';
     }
      else if(randomNumber >1 && randomNumber <= 2){
       computerchoice1 = 'Ball';
     }
      else{
        computerchoice1 = 'Stump';
    }
}
let computerchoice3;
function generateComputerChoice2(){
 let randomNumber = Math.random() * 3;
   if(randomNumber > 0 && randomNumber <= 2){
       computerchoice3 = 'Bat';
      }
      else if(randomNumber >1 && randomNumber <= 3){
       computerchoice3 = 'Ball';
      }   
     else{
           computerchoice3 = 'Stump';
    }    
}