import ContactForm from "../Components/ContactForm.jsx";
import Navigation from "../Components/navigation.jsx";


const carLogos = [
  { src: '/assets/bmw.svg', alt: 'BMW' },
  { src: '/assets/chevrolet.svg', alt: 'Chevrolet' },
  {src:  '/assets/jeep.svg', alt: 'Jeep' },
  { src: '/assets/honda.svg', alt: 'Honda' },
  { src: '/assets/toyota.svg', alt: 'Toyota' },
  { src: '/assets/nissan.svg', alt: 'Nissan' },
  { src: '/assets/mazda.svg', alt: 'Mazda' },
  { src: '/assets/kia.svg', alt: 'Kia' },
  { src: '/assets/dodge.svg', alt: 'Dodge' },
  { src: '/assets/volkswagen.svg', alt: 'Volkswagen' },
  { src: '/assets/mercedesbenz.svg', alt: 'Mercedes-Benz' },
  {src: '/assets/infiniti.svg', alt: 'Infiniti' },
  {src: '/assets/hummer.svg', alt: 'Hummer' },
  {src: '/assets/scion.svg', alt: 'Scion' },
];

function Home() {
  return (
  <div className="min-h-screen bg-black text-gray-800">
      
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-red-200 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Quality Auto Repair You Can Trust</h2>
        <p className="text-lg mb-6">My name is Cesar. I’m a self-taught car enthusiast based in Imperial County. For over 10 years I’ve been working on a little bit of everything — from clutches and water pumps to axle replacements and AC repairs.

        I started fixing cars out of passion and necessity, and I’ve built my skills one job at a time. My goal is simple: provide affordable, honest work for anyone who needs their car running right.

      This website is where I share the work I do. If you like what you see, you’ll know who to come to for your next repair.</p>
    
     <ul className="flex justify-center items-center space-x-6 my-8">
          {carLogos.map((logo) => (
            <li key={logo.alt}>
              <img src={logo.src} alt={logo.alt} className="h-10 w-auto" />
            </li>
          ))}
        </ul>
      </section>
      
      <section id="contact">
        <ContactForm />
      </section>
      

      {/* Footer */}
      <footer className="bg-red-600 text-white text-center py-4">
        <p>&copy; {new Date().getFullYear()} Cesar's Garage. All rights reserved.</p>
      </footer>
    </div>
 
  );
}

export default Home;

