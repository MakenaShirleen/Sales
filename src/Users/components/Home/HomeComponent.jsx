import { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";

function HomeComponent() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   axios
  //     .get("/api/v1/Center")
  //     .then((res) => {
  //       console.log("API Response:", res.data);

  //       const data = Array.isArray(res.data)
  //         ? res.data
  //         : Array.isArray(res.data.data)
  //         ? res.data.data
  //         : [];

  //       // Convert base64 images if necessary
  //       const formattedSlides = data.map((item) => ({
  //         ...item,
  //         image:
  //           item.image && !item.image.startsWith("http")
  //             ? `data:image/jpeg;base64,${item.image}`
  //             : item.image,
  //       }));

  //       setSlides(formattedSlides);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching slides:", err);
  //       setLoading(false);
  //     });
  // }, []);

  // useEffect(() => {
  //   if (slides.length === 0) return;

  //   const timer = setInterval(() => {
  //     setCurrent((prev) => (prev + 1) % slides.length);
  //   }, 4000);

  //   return () => clearInterval(timer);
  // }, [slides]);

  // if (loading) {
  //   return (
  //     <h3 style={{ textAlign: "center", marginTop: "50px" }}>
  //       Loading banner...
  //     </h3>
  //   );
  // }

  // if (slides.length === 0) {
  //   return (
  //     <h3 style={{ textAlign: "center", marginTop: "50px" }}>
  //       No banners found
  //     </h3>
  //   );
  // }

  return (
    <div className="home-container">
      <section className="hero">
  
  {/* LEFT SIDE - CAROUSEL */}
  <div className="hero-image">
    <div className="carousel-container">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div className="carousel-slide" key={index}>
            <img
              src="https://images.unsplash.com/photo-1682294106279-0eefabf31db6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGdyb3VwcyUyMG9mJTIwYmxhY2slMjBzdHVkZW50c3xlbnwwfHwwfHx8MA%3D%3D"
              alt={slide.titleLine2 || "banner"}
            />
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* RIGHT SIDE - CONTENT */}
  <div className="hero-content">
    <button className="shop-btn">SHOP NOW</button>

    <div className="dots">
      {slides.map((_, i) => (
        <span
          key={i}
          className={`dot ${i === current ? "active" : ""}`}
          onClick={() => setCurrent(i)}
        />
      ))}
    </div>
  </div>

</section>
      <section className="centers-section">
  <h2 className="centers-title">Our Centers</h2>

  <div className="centers">
    <div className="center-card">
      <div className="center-image">
        <img src="https://images.unsplash.com/photo-1708861619016-25ed5586687b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNob3AlMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D" alt="DeKUTES" />
      </div>
      <h3>DeKUTES</h3>
      <span className="view-more">VIEW MORE</span>
    </div>

    <div className="center-card">
      <div className="center-image">
        <img src="https://plus.unsplash.com/premium_photo-1700695638084-5f46e469e223?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmFybSUyMHByb2R1Y3RzfGVufDB8fDB8fHww" alt="Farm" />
      </div>
      <h3>Farm</h3>
      <span className="view-more">VIEW MORE</span>
    </div>

    <div className="center-card">
      <div className="center-image">
        <img src="https://images.unsplash.com/photo-1737679866763-6028791e1961?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2FmZXRlcmlhJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D" alt="DelITOM" />
      </div>
      <h3>DelITOM</h3>
      <span className="view-more">VIEW MORE</span>
    </div>
  </div>
</section>

    </div>
  );
}

export default HomeComponent;
