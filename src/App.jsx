import Header from "./comonents/Header"
import Results from "./comonents/Results";
import UserInput from "./comonents/UserInput"
import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });
 const inputIsValid = userInput.duration>=1;

  function handleChange(inputIdentifier, newValue) {
    setUserInput(prevState => ({
      ...prevState,
      [inputIdentifier]: +newValue
    }));
  }
  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      {!inputIsValid && <p className="center" style={{ color: 'red' }}>Please enter valid non-negative values for all fields.</p>}
   { inputIsValid && <Results userInput={userInput}      />}
      </>
  )
  
}

export default App
