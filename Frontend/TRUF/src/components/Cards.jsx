
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Slider from "react-slick";
import { FaSearch } from "react-icons/fa";
import "../App.css";

const TurfResults = () => {
  const [turfs, setTurfs] = useState([]);
  const [error, setError] = useState("");
  const [district, setDistrict] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  // get query params
  const queryParams = new URLSearchParams(location.search);
  const sport = queryParams.get("sport");
  const place = queryParams.get("place");
  const date = queryParams.get("date");

  // fetch turfs from backend
  useEffect(() => {
    const fetchTurfs = async () => {
      try {
        let url = "http://localhost:5900/api/turfs?";
        if (place) url += `place=${place}&`;
        if (sport) url += `sport=${sport}&`;
        if (date) url += `date=${date}`;

        const res = await axios.get(url);
        setTurfs(res.data);
        setError("");
      } catch (err) {
        setError("No turfs found for your search");
        setTurfs([]);
      }
    };

    fetchTurfs();
  }, [sport, place, date]);

  // carousel images
  const images = [
    "https://source.unsplash.com/1600x900/?football",
    "https://source.unsplash.com/1600x900/?cricket",
    "https://source.unsplash.com/1600x900/?sports",
  ];

  // carousel settings
  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  // handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (district) {
      navigate(`/results?place=${district}`);
    }
  };

  return (
    <div className="turf-page">
      {/* Background Carousel */}
      <Slider {...settings} className="background-carousel">
        {images.map((img, index) => (
          <div key={index}>
            <img src={img} alt="slide" className="carousel-img" />
          </div>
        ))}
      </Slider>

      {/* Overlay Search Bar */}
      <div className="overlay">
        <h1>Find Your Turf</h1>
        <form className="search-box" onSubmit={handleSearch}>
          <FaSearch className="icon" />
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="search-input"
          >
            <option value="">Select District</option>
            <option value="Thiruvananthapuram">Thiruvananthapuram</option>
            <option value="Kollam">Kollam</option>
            <option value="Pathanamthitta">Pathanamthitta</option>
            <option value="Alappuzha">Alappuzha</option>
            <option value="Kottayam">Kottayam</option>
            <option value="Idukki">Idukki</option>
            <option value="Ernakulam">Ernakulam</option>
            <option value="Thrissur">Thrissur</option>
            <option value="Palakkad">Palakkad</option>
            <option value="Malappuram">Malappuram</option>
            <option value="Kozhikode">Kozhikode</option>
            <option value="Wayanad">Wayanad</option>
            <option value="Kannur">Kannur</option>
            <option value="Kasaragod">Kasaragod</option>
          </select>
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>

      {/* Turf Results */}
      <div className="results-container">
        <h2>Available Turfs</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="results-grid">
          {turfs.map((turf) => (
            <div key={turf._id} className="turf-card">
              <h3>{turf.name}</h3>
              <p><b>Place:</b> {turf.place}</p>
              {turf.sport && <p><b>Sport:</b> {turf.sport}</p>}
              {turf.date && <p><b>Date:</b> {turf.date}</p>}
              <p><b>Price:</b> ₹{turf.price}</p>
              <p><b>Availability:</b> {turf.availability}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TurfResults;
