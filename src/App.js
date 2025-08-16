import React, { useState } from 'react'

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];


export default function App() {
  return (
    <div>
      <Steps />
      <Steps />
      {/* even if both components are exactly same, but the state in them are totally different, one state doesnt affect other components state */}
    </div>
  )
}
function Steps() {
  // const step = 1; //making this step dymannic
  // creatig state has 3 steps:
  //  add new state var
  //  then use it in code nd jsx
  //  update the piece of state in event handler
  //use useState()

  const [step, setStep] = useState(1);   //[state_var, setter_function]
  // console.log(arr);

  //use obj or array fro state
  // const [test , setTest] = useState({name:'Aarti'})

  const [isOpen, setIsOpen] = useState(true);

  //event handler function
  function handlePrevious() {
    // alert("Previous");
    if (step > 1)
      // setStep(step -1);
      setStep((s) => s - 1);//use callback when want to update state rather than directly changing the variable value
  }
  function handleNext() {
    // alert("Next");
    if (step < 3)
      setStep((s) => s + 1); //use callback when want to update state
    // setStep(step + 1);
    // test.name= "Fred"; // not good practice to mutate object instead use setter function i.e. dont set/update state manually bcz react is all about immutability
    // setTest({name:"Bitul"});

  }
  return (
    <>
      <button className='close' onClick={() => setIsOpen(is => !is)}>&times;</button>

      {isOpen && (  //conditional renderning
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>

          <p className="message">Step {step} : {messages[step - 1]}
            {/* {test.name} */}

          </p>

          <div className="buttons">
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handlePrevious}>Previous</button>    {/*using event handler func*/}
            <button style={{ backgroundColor: "#7950f2", color: "#fff" }} onClick={handleNext}>Next</button>
          </div>
        </div>)}
    </>
  );
}