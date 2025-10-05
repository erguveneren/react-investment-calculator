import "../util/investment.js";
import { calculateInvestmentResults, formatter } from "../util/investment.js";

export default function Result({ userInput }) {

    const resultValues = calculateInvestmentResults(userInput);
    const initialInvestment = resultValues[0].valueEndOfYear - resultValues[0].interest - resultValues[0].annualInvestment;
    

    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {resultValues.map((yearlyResult) => {
                    const totalInterest = yearlyResult.valueEndOfYear - yearlyResult.annualInvestment * yearlyResult.year - initialInvestment;
                    const totalInvestment = yearlyResult.valueEndOfYear - totalInterest;
                    return (
                        <tr>
                            <td>{yearlyResult.year}</td>
                            <td>{formatter.format(yearlyResult.valueEndOfYear)}</td>
                            <td>{formatter.format(yearlyResult.interest)}</td>
                            <td>{formatter.format(totalInterest)}</td>
                            <td>{formatter.format(totalInvestment)}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    )
}