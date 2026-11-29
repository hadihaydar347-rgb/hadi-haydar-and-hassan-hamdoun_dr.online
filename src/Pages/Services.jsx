
import doctor1 from "../Assests/doctor1.jpg";
import doctor2 from "../Assests/doctor2.jpg";
import doctorsImg from "../Assests/doctors.jpg";
import "../Assests/Services.css";

const Services = () => {
 const servicesList = [
{title: "Doctor & Patient Accounts",desc: "Users register as either a doctor or a patient to access the community.",img: doctor1},
 { title: "Recent Medical Studies", desc: "Doctors post updates and summaries of new studies for specific sicknesses.",img: doctor2},
{title: "Disease Discussion Forum",desc: "Doctors and patients post topics and discuss general diseases together.",img: doctorsImg}
  ];

return (
<div className="services">
<h1>Our Services</h1>
 <p className="subtitle">How Dr. Online helps doctors and patients connect.</p>
<div className="services-grid">
 {servicesList.map((service, index) => (
<div className="service-card" key={index}>
<img src={service.img} alt={service.title} />
<h3>{service.title}</h3>
<p>{service.desc}</p>
</div>
       ))}
      </div>
    </div>
  );
};

export default Services;