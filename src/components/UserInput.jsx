import InputArea from "./InputArea";

export default function UserInput({userInput, updateUserInput}) {

    return (
        <section id="user-input" > 

            <div className="input-group">
                <InputArea onInputChange={updateUserInput} inputType={"initialInvestment"} inputValue={userInput}>Initial Investment</InputArea>
                <InputArea onInputChange={updateUserInput} inputType={"annualInvestment"} inputValue={userInput}>Annual Investment</InputArea>
            </div>


            <div className="input-group">
                <InputArea onInputChange={updateUserInput} inputType={"expectedReturn"} inputValue={userInput}>Expected Return</InputArea>
                <InputArea onInputChange={updateUserInput} inputType={"duration"} inputValue={userInput}>Duration</InputArea>
            </div>

        </section>
    )
}