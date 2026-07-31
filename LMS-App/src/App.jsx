import { useState } from "react";
import "./App.css";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    instructor: "John Smith",
    category: "Web Development",
    duration: "12 Weeks",
    progress: 75,
    icon: "💻",
  },
  {
    id: 2,
    title: "Python Programming",
    instructor: "Sarah Williams",
    category: "Programming",
    duration: "8 Weeks",
    progress: 60,
    icon: "🐍",
  },
  {
    id: 3,
    title: "Data Science & Analytics",
    instructor: "David Brown",
    category: "Data Science",
    duration: "10 Weeks",
    progress: 45,
    icon: "📊",
  },
  {
    id: 4,
    title: "Artificial Intelligence",
    instructor: "Emily Johnson",
    category: "AI & ML",
    duration: "14 Weeks",
    progress: 30,
    icon: "🤖",
  },
  {
    id: 5,
    title: "UI/UX Design",
    instructor: "Michael Lee",
    category: "Design",
    duration: "6 Weeks",
    progress: 85,
    icon: "🎨",
  },
  {
    id: 6,
    title: "Cloud Computing",
    instructor: "Robert Wilson",
    category: "Cloud",
    duration: "9 Weeks",
    progress: 50,
    icon: "☁️",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const categories = [
    "All",
    "Web Development",
    "Programming",
    "Data Science",
    "AI & ML",
    "Design",
    "Cloud",
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      course.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const enrollCourse = (id) => {
    if (!enrolledCourses.includes(id)) {
      setEnrolledCourses([...enrolledCourses, id]);
    }
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🎓 LearnHub</div>

        <div className="nav-links">
          <a href="#dashboard">Dashboard</a>
          <a href="#courses">Courses</a>
          <a href="#progress">Progress</a>
        </div>

        <div className="profile">
          👤 Renuga Devi
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Learn. Grow. Succeed.</h1>
          <p>
            Explore professional courses and improve your skills
            with LearnHub.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search for courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="dashboard" id="dashboard">
        <h2>Learning Dashboard</h2>

        <div className="stats">
          <div className="stat-card">
            <span>📚</span>
            <h3>{courses.length}</h3>
            <p>Total Courses</p>
          </div>

          <div className="stat-card">
            <span>🎯</span>
            <h3>{enrolledCourses.length}</h3>
            <p>Enrolled Courses</p>
          </div>

          <div className="stat-card">
            <span>🏆</span>
            <h3>3</h3>
            <p>Completed Courses</p>
          </div>

          <div className="stat-card">
            <span>📈</span>
            <h3>68%</h3>
            <p>Overall Progress</p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="courses-section" id="courses">
        <div className="section-header">
          <h2>Explore Courses</h2>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="course-grid">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div className="course-card" key={course.id}>
                <div className="course-icon">
                  {course.icon}
                </div>

                <div className="course-content">
                  <span className="category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="instructor">
                    👨‍🏫 {course.instructor}
                  </p>

                  <p>⏱️ {course.duration}</p>

                  <div className="progress-info">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${course.progress}%`,
                      }}
                    ></div>
                  </div>

                  <button
                    className={
                      enrolledCourses.includes(course.id)
                        ? "enrolled"
                        : ""
                    }
                    onClick={() => enrollCourse(course.id)}
                  >
                    {enrolledCourses.includes(course.id)
                      ? "✓ Enrolled"
                      : "Enroll Now"}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>😔 No Courses Found</h3>
              <p>Try searching for another course.</p>
            </div>
          )}
        </div>
      </section>

      {/* Progress Section */}
      <section className="progress-section" id="progress">
        <h2>Your Learning Progress</h2>

        <div className="progress-box">
          <div>
            <h3>Overall Course Progress</h3>
            <p>Keep learning and achieve your goals!</p>
          </div>

          <div className="large-progress">
            <div className="large-progress-fill"></div>
          </div>

          <strong>68% Completed</strong>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 LearnHub LMS | Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;