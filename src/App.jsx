import './index.css'
import Header from "./components/Header"
import Result from "./components/Result"
import UserInput from "./components/UserInput"
import { useState } from "react";


function App() {

  const [userInput, setUserInput] = useState({
        initialInvestment: 12000,
        annualInvestment: 1500,
        expectedReturn: 6,
        duration: 10
    })

    const isUserInputValid = (userInput.duration >= 1) && (userInput.initialInvestment > 0) && (userInput.annualInvestment > 0) && (userInput.expectedReturn > 0);

    function updateUserInput(inputType, updatedValue) {
        setUserInput((prevUserInput) => {
            let updatedUserInput = {...prevUserInput};
            updatedUserInput[inputType] = updatedValue;
            return updatedUserInput;
        });
    }



  return (
    <>
      <Header></Header>
      <UserInput userInput={userInput} updateUserInput={updateUserInput}></UserInput>
      {!isUserInputValid && <h1 className="center">Input values are not valid!</h1>}
      {isUserInputValid && <Result userInput={userInput}></Result>}
    </>
  )
}

export default App
