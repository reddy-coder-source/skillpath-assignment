import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL = "https://syncsphere-hiv6.onrender.com";

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [country, setCountry] = useState("US");

  // =========================
  // COURSE API
  // =========================

  const fetchCourses = () => {
    setLoading(true);
    setError("");

    fetch(`${API_BASE_URL}/assignment/course-data`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Course API failed");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Courses:", data);

        setCourses(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);

        setError("Unable to load courses. Please try again.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // =========================
  // COUNTRY API
  // =========================

  useEffect(() => {
    fetch(`${API_BASE_URL}/assignment/country-code`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Country API failed");
        }

        return response.json();
      })
      .then((data) => {
        setCountry(data.countryCode || "US");
      })
      .catch(() => {
        setCountry("US");
      });
  }, []);

  // =========================
  // PRICE FORMAT
  // =========================

  const formatPrice = (course) => {
    if (country === "IN") {
      return `₹${(course.pricePaise / 100).toLocaleString("en-IN")}`;
    }

    return `$${(course.priceUsdCents / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="app">

      {/* HERO */}

      <section className="hero">

        <p className="hero-label">
          SKILLPATH
        </p>

        <h1>
          Learn Skills That Shape Your Future
        </h1>

        <p className="hero-description">
          Build practical skills through curated courses
          designed to help you grow.
        </p>

        <button className="hero-button">
          Browse Courses
        </button>

      </section>


      {/* COURSES */}

      <section className="courses-section">

        <div className="section-heading">

          <p>
            LEARN & GROW
          </p>

          <h2>
            Explore Our Courses
          </h2>

        </div>


        {/* LOADING */}

        {loading && (
          <div className="status">

            <div className="spinner"></div>

            <p>
              Loading courses...
            </p>

          </div>
        )}


        {/* ERROR */}

        {!loading && error && (
          <div className="status">

            <p>
              {error}
            </p>

            <button onClick={fetchCourses}>
              Retry
            </button>

          </div>
        )}


        {/* EMPTY */}

        {!loading &&
          !error &&
          courses.length === 0 && (

            <div className="status">

              <p>
                No courses available.
              </p>

            </div>

          )}


        {/* COURSE CARDS */}

        {!loading &&
          !error &&
          courses.length > 0 && (

            <div className="course-grid">

              {courses.map((course) => (

                <article
                  className="course-card"
                  key={course.courseCode}
                >

                  <div className="course-category">
                    {course.mainCategory}
                  </div>

                  <h3>
                    {course.courseName}
                  </h3>

                  <p className="course-description">
                    {course.description}
                  </p>

                  <div className="course-bottom">

                    <span className="course-price">
                      {formatPrice(course)}
                    </span>

                    {course.refundable && (
                      <span className="refundable">
                        Refundable
                      </span>
                    )}

                  </div>

                </article>

              ))}

            </div>

          )}

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-links">

          <a href="#about">
            About
          </a>

          <a href="#contact">
            Contact
          </a>

          <a href="#privacy">
            Privacy
          </a>

        </div>

        <p>
          © 2026 Skillpath. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;