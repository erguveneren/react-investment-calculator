export default function InputArea({children, onInputChange, inputType, inputValue}) {
    return(
        <div>
            <label>
                {children}
            </label>
            <input type="number" required value={inputValue[inputType]} onChange={(e) => onInputChange(inputType,e.target.value)}>
            </input> 
        </div> 
    )
}