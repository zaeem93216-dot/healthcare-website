<<<<<<< HEAD
import { Routes, Route } from "react-router-dom";
import DoctorsList from "./pages/Doctors/DoctorsList";
import DoctorDetails from "./pages/Doctors/DoctorDetails";

function App() {
  return (
    <Routes>
      <Route path="/doctors" element={<DoctorsList />} />
      <Route path="/doctors/:id" element={<DoctorDetails />} />
    </Routes>
=======
import { useState } from 'react';
import ContactUs from './components/ContactUs';
import EmergencyInfo from './components/EmergencyInfo';
import BlogList from './components/BlogList';
import IndividualBlog from './components/IndividualBlog';

function App() {
  // State controlling which page view is currently mounted on the screen
  const [currentPage, setCurrentPage] = useState('blog-list');

  return (
    <div style={{ backgroundColor: '#f4f6f9', minHeight: '100vh', paddingBottom: '40px' }}>
      
      {/* Dynamic Navigation Bar tracking Ahmed's Tasks */}
      <nav style={{ backgroundColor: '#ffffff', padding: '15px 20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'center', gap: '15px' }}>
        <button 
          onClick={() => setCurrentPage('blog-list')}
          style={{ padding: '10px 15px', fontWeight: 'bold', cursor: 'pointer', border: 'none', borderRadius: '4px', backgroundColor: currentPage === 'blog-list' || currentPage === 'individual-blog' ? '#28a745' : 'transparent', color: currentPage === 'blog-list' || currentPage === 'individual-blog' ? '#fff' : '#555' }}
        >
          📰 Blog Listing Page
        </button>
        <button 
          onClick={() => setCurrentPage('individual-blog')}
          style={{ padding: '10px 15px', fontWeight: 'bold', cursor: 'pointer', border: 'none', borderRadius: '4px', backgroundColor: currentPage === 'individual-blog' ? '#17a2b8' : 'transparent', color: currentPage === 'individual-blog' ? '#fff' : '#555' }}
        >
          📄 Individual Blog View
        </button>
        <button 
          onClick={() => setCurrentPage('emergency')}
          style={{ padding: '10px 15px', fontWeight: 'bold', cursor: 'pointer', border: 'none', borderRadius: '4px', backgroundColor: currentPage === 'emergency' ? '#dc3545' : 'transparent', color: currentPage === 'emergency' ? '#fff' : '#555' }}
        >
          🚨 Emergency Board
        </button>
        <button 
          onClick={() => setCurrentPage('contact')}
          style={{ padding: '10px 15px', fontWeight: 'bold', cursor: 'pointer', border: 'none', borderRadius: '4px', backgroundColor: currentPage === 'contact' ? '#007bff' : 'transparent', color: currentPage === 'contact' ? '#fff' : '#555' }}
        >
          ✉️ Contact Page
        </button>
      </nav>

      {/* Main Content Area Routing Logic */}
      <main>
        {currentPage === 'contact' && <ContactUs />}
        {currentPage === 'emergency' && <EmergencyInfo />}
        {currentPage === 'blog-list' && <BlogList />}
        
        {/* Wire up the back button parameter to slide back to the list cleanly */}
        {currentPage === 'individual-blog' && <IndividualBlog onBack={() => setCurrentPage('blog-list')} />}
      </main>

    </div>
>>>>>>> origin/feature/contact-blog
  );
}

export default App;