import { Link } from 'react-router-dom';
import { BsFillSearchHeartFill } from "react-icons/bs";
import './Header.css';

export default function Header() {
    return (
        <header className='header'>
            <Link to='/' className='logo'>
                <span className='logo-m'>M</span>
                <span className='logo-d'>D</span>
                <span className='logo-x'>X</span>
            </Link>


        </header>
    )
}
