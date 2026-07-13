import { useState } from 'react';

function BlogList() {
  // State 1: Tracks which category filter is active ('all', 'Health Tips', 'Disease Information')
  const [activeFilter, setActiveFilter] = useState('all');
  
  // State 2: Tracks which specific blog card is being hovered for the zoom effect
  const [hoveredCardId, setHoveredCardId] = useState(null);

  // Upgraded data array explicitly covering CodeCelix text requirements
  const blogPosts = [
    {
      id: 1,
      title: "5 Crucial Habits for Maintaining Heart Health",
      type: "Health Tips",
      summary: "Discover simple daily routines, dietary choices and exercise minimums that can significantly strengthen your cardiovascular system.",
      date: "July 12, 2026",
      readTime: "4 min read"
    },
    {
      id: 2,
      title: "Understanding Dengue Fever: Prevention & Care",
      type: "Disease Information",
      summary: "A comprehensive clinical breakdown of Dengue symptoms, mosquito mitigation strategies and critical platelet monitoring guidelines.",
      date: "July 09, 2026",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Beating the Heat: Hydration Guidelines for Summer",
      type: "Health Tips",
      summary: "Learn how to calculate your daily electrolyte needs and identify the early, silent warning signs of heat exhaustion.",
      date: "July 05, 2026",
      readTime: "3 min read"
    },
    {
      id: 4,
      title: "Managing Type-2 Diabetes: Myths vs. Medical Facts",
      type: "Disease Information",
      summary: "We debunk common misconceptions about sugar consumption, insulin dependency and sustainable lifestyle management frameworks.",
      date: "June 28, 2026",
      readTime: "6 min read"
    }
  ];

  // Logic: Filter the posts array based on what the activeFilter state says
  const filteredPosts = activeFilter === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.type === activeFilter);

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      
      {/* Page Headers */}
      <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#333' }}>Health & Wellness Blog</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Verified medical articles, preventive guidelines and clinician insights.
      </p>

      {/* Interactive Category Filter Bar (Fulfills Category Requirement) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px' }}>
        {['all', 'Health Tips', 'Disease Information'].map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              border: activeFilter === category ? 'none' : '1px solid #ccc',
              backgroundColor: activeFilter === category ? '#28a745' : '#ffffff',
              color: activeFilter === category ? '#ffffff' : '#333',
              fontWeight: 'bold',
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.2s ease' // Smooth hover effect
            }}
          >
            {category === 'all' ? 'Show All' : category}
          </button>
        ))}
      </div>

      {/* Responsive Grid Container */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '30px' 
      }}>
        
        {/* Render our filtered list dynamically */}
        {filteredPosts.map((post) => {
          const isCardHovered = hoveredCardId === post.id;

          return (
            <div
              key={post.id}
              onMouseEnter={() => setHoveredCardId(post.id)}
              onMouseLeave={() => setHoveredCardId(null)}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: isCardHovered ? '0 12px 24px rgba(0,0,0,0.1)' : '0 2px 6px rgba(0,0,0,0.02)',
                
                // Section 5: Dynamic Card Zoom Animation Setup
                transform: isCardHovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
                transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                cursor: 'pointer'
              }}
            >
              <div>
                {/* Visual Category Badge */}
                <span style={{
                  fontSize: '11px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  backgroundColor: post.type === 'Health Tips' ? '#e2f5ea' : '#fff3cd',
                  color: post.type === 'Health Tips' ? '#28a745' : '#856404'
                }}>
                  {post.type}
                </span>

                <h3 style={{ margin: '15px 0 10px 0', fontSize: '20px', color: '#222', lineHeight: '1.4' }}>
                  {post.title}
                </h3>
                
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                  {post.summary}
                </p>
              </div>

              {/* Bottom Card Meta Info */}
              <div>
                <hr style={{ border: 'none', borderTop: '1px solid #eee', marginBottom: '15px' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '12px', color: '#999' }}>{post.date}</span>
                    <span style={{ fontSize: '11px', color: '#b3b3b3', marginTop: '2px' }}>{post.readTime}</span>
                  </div>
                  
                  <button style={{
                    backgroundColor: '#ffffff',
                    color: '#28a745',
                    border: '1px solid #28a745',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '13px',
                    transition: 'all 0.2s ease'
                  }}>
                    Read More
                  </button>
                </div>
              </div>

            </div>
          );
        })}

      </div>

      {/* Empty State Fallback */}
      {filteredPosts.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999', marginTop: '40px' }}>No articles found in this category.</p>
      )}

    </div>
  );
}

export default BlogList;