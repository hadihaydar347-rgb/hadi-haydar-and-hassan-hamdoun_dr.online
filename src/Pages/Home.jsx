import doctor1 from'../Assests/doctor1.jpg';
import doctor2 from '../Assests/doctor2.jpg';
import doctor3 from '../Assests/doctor3.jpg';
import doctor from '../Assests/doctors.jpg';
import "../Assests/Home.css";
  

const Home = () => {
  const doctors = [
    { name: "Dr. ali abou zeid", role: "Cardiologist", img: doctor1 },
    { name: "Dr. tarek jaber ", role: "Neurologist", img: doctor2 },
    { name: "Dr. huseein hachouche", role: "General Medicine", img: doctor3 }
  ];
  return (
    <div className="Home">
    <div className="hero">
        <div>
          <h1>Dr. Online</h1>
          <p>
            A simple space where doctors share recent medical studies and
            discuss illnesses with patients.
          </p>
          
        </div>
        <img
          src={doctor}
          alt="Doctors"
        />
      </div>

      <h2>Our Doctors</h2>
      <div className="grid">
        {doctors.map((doc, index) => (
          <div className="card" key={index}>
            <img src={doc.img} alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.role}</p>
          </div>
        ))}
      </div>

      <h2>What We Do</h2>
      <ul className="list">
        <li>Doctors and patients register as users.</li>
        <li>Doctors post recent medical studies for different sicknesses.</li>
        <li>Doctors and patients discuss diseases and share topics together.</li>
      </ul>
    </div>
  );
};

  export default Home;