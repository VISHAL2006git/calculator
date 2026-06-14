let buttons = document.querySelectorAll("button");
let display = document.getElementById("display");
let expression="";
let justCalculated=false;
buttons.forEach((button) =>{
    button.addEventListener("click",()=>{
        const value=button.innerText;
        if(value==='C'){
            expression="";
            display.innerText=0;
            return;
        }
        
        if(value==='='){
            try{
                expression=eval(expression).toString();
                display.innerText=expression;
                justCalculated=true;
            }
            catch{
                display.innerText="Error";
                expression="";
            }
            return;
        }
        if(button.id==='bs'){
            expression=expression.slice(0,-1);
            display.innerText=expression;
            return;
        }
        const operators=['+','-','*','/'];
        const lastChar=expression[expression.length-1];
        if(operators.includes(value) && operators.includes(lastChar)){
            return;
        }
        if(justCalculated){
            expression="";
            justCalculated=false;
        }
        expression+=value;
        display.innerText=expression;
    });
});