import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate, useParams, Outlet } from 'react-router-dom';
import { useState } from 'react';
import ProtectedRoute from './ProtectedRoute';

const Home = () => <h1>Home Page</h1>;
const About = () => <h1>About Page</h1>;
const NotFound = () => <h1>404 - Page Not Found</h1>;

const Courses = () => {
  const courses = [
    { id: 1, name: 'React Basics' },
    { id: 2, name: 'SpringBoot' },
    { id: 3, name: 'Node.js' },
    { id: 4, name: 'UI/UX Design' },
    { id: 5, name: 'DSA' }
  ];
  return (
    <div>
      <h1>Courses</h1>
      {courses.map(c => (
        <div key={c.id}><Link to={`/courses/${c.id}`}>{c.name}</Link></div>
      ))}
    </div>
  );
};

const CourseDetails = () => {
  const { id } = useParams();
  return <h1>Details for Course ID: {id}</h1>;
};

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const handleLogin = (role) => {
    setUser({ role });
    navigate(role === 'Admin' ? '/admin' : '/dashboard');
  };
  return (
    <div>
      <h1>Login</h1>
      <button onClick={() => handleLogin('Student')}>Login as Student</button>
      <button onClick={() => handleLogin('Admin')}>Login as Admin</button>
    </div>
  );
};

const DashboardLayout = () => (
  <div>
    <h1>Student Dashboard</h1>
    <nav>
      <Link to="profile">Profile</Link> | <Link to="my-courses">My Courses</Link>
    </nav>
    <hr />
    <Outlet />
  </div>
);

const AdminLayout = () => (
  <div>
    <h1>Admin Panel</h1>
    <nav><Link to="add-course">Add Course</Link></nav>
    <hr />
    <Outlet />
  </div>
);

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <nav style={{ padding: '10px', background: '#eee' }}>
        <NavLink to="/" style={({isActive}) => ({ marginRight: '10px', fontWeight: isActive ? 'bold' : 'normal'})}>Home</NavLink>
        <NavLink to="/about" style={({isActive}) => ({ marginRight: '10px', fontWeight: isActive ? 'bold' : 'normal'})}>About</NavLink>
        <NavLink to="/courses" style={({isActive}) => ({ marginRight: '10px', fontWeight: isActive ? 'bold' : 'normal'})}>Courses</NavLink>
        {!user && <NavLink to="/login">Login</NavLink>}
        {user && <button onClick={() => setUser(null)}>Logout</button>}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route element={<ProtectedRoute user={user} allowedRole="Student" />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="profile" element={<h2>My Profile</h2>} />
            <Route path="my-courses" element={<h2>Enrolled Courses</h2>} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute user={user} allowedRole="Admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="add-course" element={<h2>Form to Add Course</h2>} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
