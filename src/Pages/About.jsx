import doctor from '../Assests/doctors.jpg';
import "../Assests/About.css";


const About = () => {
  const rules = [
    "Doctors share clear summaries of recent studies for specific sicknesses.",
    "Doctors and patients discuss general health topics and illnesses respectfully.",
    "Online discussions are for awareness and learning, not emergency medical care."
  ];

  return (
<div className="about">
<h1>About Dr. Online</h1>

<div className="about the box">
<img src={doctor} alt="doctor" />
<div>
<h2>Who We Are</h2>
 <p>
Dr. Online is a web platform designed for both doctors and patients.
Doctors can post updates on recent medical studies for different
sicknesses, and both doctors and patients can open and join
discussions about diseases in general.
</p>
</div>
 </div>

<h2>Our Mission</h2>
<p className="mission text">
 Medical research comes out all the time, and patients often look for
clear, reliable explanations. Our goal is to make recent studies easier
 to follow and create a helpful space where doctors and patients can talk
 about health conditions together.
 </p>

<h2>Community Guidelines</h2>
<ul className="about list">
{rules.map((rule, index) => (
<li key={index}>{rule}</li> ))}
      </ul>
    </div>
  );
};

export default About;