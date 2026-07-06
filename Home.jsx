
import React from "react";
import {
  FaUserGraduate,
  FaUniversity,
  FaBuilding,
  FaArrowRight,
} from "react-icons/fa";

import "../styles/Home.css";

import Logo from "../assets/logo1.png";
import sendMessage from "../assets/logo.png";
import HeroImage from "../assets/amico.png";
import PartnerLogos from "../assets/partner-logos.png";
import BackgroundBorder1 from "../assets/Background+Border+Shadow (2).png"
import BackgroundBorder2 from "../assets/Background+Border+Shadow.png"
import BackgroundBorder3 from "../assets/Background+Border+Shadow (3).png"
import BackgroundBorder4 from "../assets/Margin (5).png"
import BackgroundBorder5 from "../assets/Margin (6).png"
import BackgroundBorder6 from "../assets/background-shape.png"
import Personimage from '../assets/cta-background.png'

const Home = () => {
  return (
    <>
      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          <img src={Logo} alt="EduHire Logo" />
        </div>

        {/* <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul> */}
        <div className="login-container">
          <button className="login-normal">
            login
          </button>


          <button className="login-btn">
            get Started
          </button>
        </div>

      </nav>

      {/* ================= HERO SECTION ================= */}

      <section className="hero" id="home">

        <div className="hero-left-container">
          <span className="span-hero">
            • NOW POWERED BY AI 2.0
          </span>

          <h1 className="hero-left">
            Bridging Ambition With
            <br />
            Opportunity
          </h1>

          <p>
            Empowering the next generation of talent by connecting high-performing
            candidates with industry-leading organizations through AI-driven matching.
          </p>


          <div className="profiles-icon-container">

            <div className="icons-container">

              <img className="profile-img-size" src={BackgroundBorder2} alt="img1" />
              <img className="profile-img-size" src={BackgroundBorder3} style={{ position: "relative", right: "15px" }} alt="img2" />
              <img className="profile-img-size" src={BackgroundBorder1} style={{ position: "relative", right: "30px" }} alt="img3" />
              {/* <img src=
                {Background1} alt="Background1" />
              <img src={Background2} alt="Background2" />
              <img src={Background3} alt="Background3" /> */}
            </div>

            <div>
              Join 50k+ professionals hired this month
            </div>
          </div>


        </div>

        <div className="hero-right">
          <img src={HeroImage} alt="Hero Illustration" />
        </div>

      </section>

      {/* ================= PARTNER LOGOS ================= */}

      <section className="companies">

        <img
          src={PartnerLogos}
          alt="Partner Companies"
          className="partner-image"
        />

      </section>

      {/* ================= FEATURES ================= */}

      <section className="features" id="features">

        <h4 className="tailor-content">Tailored Solutions For Everyone</h4>



        <p className="feature-subtitle">
          Seamlessly connecting talent, growth, and institutional excellence with a modern,
          human-centric approach.
        </p>

        {/* <div className="feature-grid">

          

          <div className="feature-card">

            <div className="icon-box student">
              <FaUserGraduate />
            </div>

            <h3></h3>

            <p>
              Create your profile, discover internships,
              apply for jobs and get hired faster.
            </p>

            <a href="#">
              Learn More
              <FaArrowRight />
            </a>

          </div>

         

          <div className="feature-card">

            <div className="icon-box university">
              <FaUniversity />
            </div>

            <h3>Universities</h3>

            <p>
              Manage placements, student records,
              and organize campus recruitment drives.
            </p>

            <a href="#">
              Learn More
              <FaArrowRight />
            </a>

          </div>

          

          <div className="feature-card">

            <div className="icon-box recruiter">
              <FaBuilding />
            </div>

            <h3>Recruiters</h3>

            <p>
              Post jobs, schedule interviews and hire
              verified talent from top universities.
            </p>

            <a href="#">
              Learn More
              <FaArrowRight />
            </a>

          </div> 

        </div>  */}

        <div className="feature-grid">

          {/* Candidates */}
          <div className="feature-card">
            <div className="icon-box candidate">
              <img className="img-container" src={BackgroundBorder6} alt="img4" />
            </div>

            <h3 className="names-testimonal">For Candidates</h3>

            <p>
              Accelerate your career growth with AI-powered job matching and
              direct access to top-tier hiring managers across the globe.
            </p>

            <ul>
              <li>Personalized Job Alerts</li>
              <li>AI Resume Optimization</li>
            </ul>

            <a className="names-testimonal" href="#">
              Get Started <FaArrowRight />
            </a>
          </div>

          {/* Employers */}
          <div className="feature-card">
            <div className="icon-box employer">
              <img className="img-container1" src={BackgroundBorder4} alt="img5" />
            </div>

            <h3 className="names-testimonal">For Employers</h3>

            <p>
              Build a sustainable talent pipeline with automated screening and
              high-precision sourcing tools designed for modern recruitment.
            </p>

            <ul>
              <li>Instant Talent Sourcing</li>
              <li>Hiring Analytics Dashboard</li>
            </ul>

            <a className="names-testimonal" href="#">
              Start Hiring <FaArrowRight />
            </a>
          </div>

          {/* Institutions */}
          <div className="feature-card">
            <div className="icon-box institution">
              <img className="img-container2" src={BackgroundBorder5} alt="img6" />
            </div>

            <h3 className="names-testimonal">For Institutions</h3>

            <p>
              Streamline placement tracking and strengthen industry partnerships
              with a centralized hub for student success and alumni engagement.
            </p>

            <ul>
              <li>Placement Success Metrics</li>
              <li>Corporate Network Access</li>
            </ul>

            <a className="names-testimonal" href="#">
              Partner with Us <FaArrowRight />
            </a>
          </div>

        </div>

      </section>

      {/* ================= STATISTICS ================= */}

      <section style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="statistics">

          <div className="stat-card">
            <h2>500K+</h2>
            <p>Students Registered</p>
          </div>

          <div className="stat-card">
            <h2>10K+</h2>
            <p>Partner Universities</p>
          </div>

          {/* <div className="stat-card">
          <h2>5K+</h2>
          <p>Recruiters Hiring</p>
        </div> */}

          <div className="stat-card">
            <h2>95%</h2>
            <p>Placement Success</p>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="testimonials" id="testimonials">

        <h4 className="succes-style">SUCCESS STORIES</h4>

        <h2 className="testominal-h2">Voices from our thriving community</h2>

        <div className="testimonial-container">

          <div className="testimonial-card">
            <div style={{ display: 'flex', marginBottom: '10px', gap: '10px' }}>
              <div className="avatar">
                <img src={Personimage} alt="person-image-review-1" style={{ width: '100%' }} />
              </div>
              <div style={{display:'flex', flexDirection:'column'}}>
                <div className="stars">★★★★★</div>
                <div>
                  <p className="user-name-review">Sarah Chen</p>
                  <span className="user-description">Product Designer @ Aura Systems</span>
                </div>
              </div>

            </div>



            <p style={{ fontStyle: 'italic', fontSize: '18px' }}>
              "ConnectHire transformed my job search. The AI
              matching felt intuitive, and within two weeks, I was
              interviewed and hired by my dream company in
              fintech. The process was seamless."
            </p>

            <div className="user">


            </div>

          </div>

          <div className="testimonial-card">
            <div style={{ display: 'flex', marginBottom: '10px', gap: '10px' }}>
              <div className="avatar">
                <img src={Personimage} alt="person-image-review-1" style={{ width: '100%' }} />
              </div>
              <div style={{display:'flex', flexDirection:'column'}}>
                <div className="stars">★★★★★</div>
                <div>
                  <p className="user-name-review">David Miller</p>
                  <span className="user-description">Talent Director @ Zenith Capital</span>
                </div>
              </div>

            </div>
            <p style={{ fontStyle: 'italic', fontSize: '18px' }}>
              "The quality of candidates on ConnectHire is
              unmatched. We reduced our time-to-hire by 40%
              and have found some of our most productive team
              members through their automated screening."
            </p>

          </div>

        </div>

      </section>


      {/* ================= CALL TO ACTION ================= */}

      <section className="cta">

        <h2>
          Ready To Start Your
          <br />
          Career Journey?
        </h2>

        <p>
          Join thousands of students, universities and recruiters
          already using EduHire.
        </p>

        <div className="cta-buttons">

          <button className="white-btn">
            Find You Next Role
          </button>

          <button className="purple-btn">
            Hire Top Talent
          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer" id="contact">

        <div className="footer-container">

          <div className="footer-column">

            <h2>ConnectHire</h2>

            <p>
              The leading platform for professional
placements and talent acquisition.
Connecting ambition with industry
excellence.
            </p>

          </div>

          <div className="footer-column">

            <h3>COMPANY</h3>

            <ul>
              <li>About Us</li>
              <li>Success Stories</li>
              <li>Partner Program</li>
              <li>Careers</li>
            </ul>

          </div>

          <div className="footer-column">

            <h3>SUPPORT</h3>

            <ul>
              <li>Contact Support</li>
              <li>Privacy Policy</li>
              <li>Terms of Conditions</li>
              <li>Cookie policy</li>
            </ul>

          </div>

          <div className="footer-column">

            <h3>NEWSELLER</h3>

            <div className="social-icons">

              <p>
                Get the latest career opportunities
delivered to your inbox.
              </p>

            </div>
            <div style={{marginTop:'20px', display:'flex', gap:'10px'}}>
              <input placeholder="Email" type='email' className="email-footer" />
              <div>
                <img src={sendMessage} className="send-message-style"/>
              </div>
            </div>

          </div>

        </div>

        <hr />

        <p className="copyright">
          © 2024 ConnectHire. Empowering professional futures across the globe..
        </p>

      </footer>

    </>
  );
};

export default Home;