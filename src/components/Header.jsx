import appLogo from '../../public/investment-calculator-logo.png'
import '../index.css'


export default function Header() {
    return (
    <header id='header'>
        <img src={appLogo}>
        </img>
        <h1>
            Investment Calculator
        </h1>
    </header>
    )
}