import { useState } from 'react';

function IndividualBlog({ onBack }) {
  // State to track hover animation on the back button
  const [isHovered, setIsHovered] = useState(false);

  // Sample data showing a detailed view of one of your blog entries
  const article = {
    title: "Understanding Dengue Fever: Prevention & Care",
    category: "Disease Information",
    date: "July 09, 2026",
    readTime: "7 min read",
    author: "Dr. Asif Malik (Consultant Physician)",
    content: [
      "Dengue fever is a viral infection transmitted to humans through the bites of infected female Aedes aegypti mosquitoes. It is highly prevalent during and immediately following heavy monsoon seasons in urban areas.",
      "Common symptoms include a sudden onset of high-grade fever (often touching 104°F), intense headaches, pain behind the eyes, severe muscle and joint pain (often called 'breakbone fever') and distinctive red skin rashes.",
      "Prevention strategies center entirely on vector control. Ensure no stagnant water accumulates in open containers, flower pots or discarded tires around your living area. Using mosquito nets and repellents containing DEET is highly recommended during peak biting hours at dawn and dusk.",
      "Medical care involves tracking blood counts and platelet drops closely. Patients must get adequate rest, stay highly hydrated with oral rehydration salts (ORS) and strictly avoid self-medicating with common painkillers like Aspirin or Ibuprofen, which can worsen internal bleeding risks."
    ]
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px', lineHeight: '1.7' }}>
      
      {/* 1. Back Button with Custom Hover Effect */}
      <button 
        onClick={onBack}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          padding: '10px 20px',
          backgroundColor: isHovered ? '#255e96' : '#87b1dd',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginBottom: '30px',
          transition: 'background-color 0.2s ease',
          fontSize: '14px'
        }}
      >
        ← Back to Blog List
      </button>

      {/* 2. Article Header Section */}
      <div style={{ marginBottom: '25px' }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          padding: '5px 10px',
          borderRadius: '4px',
          backgroundColor: '#fff3cd',
          color: '#856404'
        }}>
          {article.category}
        </span>

        <h1 style={{ fontSize: '32px', color: '#222', marginTop: '15px', marginBottom: '15px', lineHeight: '1.3' }}>
          {article.title}
        </h1>

        {/* Article Metadata Details */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px', color: '#777', borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
          <span>📅 Date: {article.date}</span>
          <span>⏱️ Reading Time: {article.readTime}</span>
          <span>✍️ Author: {article.author}</span>
        </div>
      </div>

      {/* 3. Main Text Body Layout */}
      <article style={{ fontSize: '16px', color: '#333' }}>
        {article.content.map((paragraph, index) => (
          <p key={index} style={{ marginBottom: '20px', textAlign: 'justify' }}>
            {paragraph}
          </p>
        ))}
      </article>

      {/* 4. Professional Medical Disclaimer Box */}
      <div style={{ backgroundColor: '#f8f9fa', borderLeft: '4px solid #dc3545', padding: '15px', borderRadius: '4px', marginTop: '40px' }}>
        <p style={{ margin: 0, fontSize: '13px', color: '#666', fontStyle: 'italic' }}>
          <strong>Medical Disclaimer:</strong> This health resource is part of the CodeCelix responsive UI evaluation module. Always consult a certified medical practitioner for actual diagnostic assessments or clinical treatment plans.
        </p>
      </div>

    </div>
  );
}

export default IndividualBlog;