import logo from '../assets/Logo.png';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';


function Navigation(){
return(

      <header className="bg-gray-200 text-black p-4">
        <div className="container mx-auto flex justify-between items-center">
          <img src={logo} alt="Cesar's Garage Logo" className="h-24" />
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/gallery" className="hover:underline">Gallery</Link>
            <HashLink smooth to="/#contact" className="hover:underline">Contact</HashLink>
            
          </nav>
        </div>
      </header>
    );
    
}
export default Navigation;