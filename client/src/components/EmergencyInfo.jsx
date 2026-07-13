import { useState } from 'react';

function EmergencyInfo() {
  // State to track which specific card is currently hovered for animations
  const [hoveredCardId, setHoveredCardId] = useState(null);

  // Categorized data exactly matching CodeCelix Requirement #14
  const emergencyCategories = [
    {
      id: "amb",
      title: "🚑 Ambulance Networks",
      color: "#dc3545",
      contacts: [
        { name: "Rescue 1122 (Medical & Trauma)", phone: "1122" },
        { name: "Edhi Ambulance Service", phone: "115" },
        { name: "Aman Ambulance", phone: "1021" }
      ]
    },
    {
      id: "pol",
      title: "👮 Police & Security",
      color: "#007bff",
      contacts: [
        { name: "Police Helpline (Madadgar)", phone: "15" },
        { name: "National Highway Police", phone: "130" }
      ]
    },
    {
      id: "bld",
      title: "🩸 Blood Banks & Transfusions",
      color: "#e83e8c",
      contacts: [
        { name: "Pakistan Red Crescent (Hilal-e-Ahmar)", phone: "1030" },
        { name: "Fatimid Foundation Islamabad", phone: "(051) 32258656" },
        { name: "Sundas Foundation Network", phone: "(042) 35432241" }
      ]
    },
    {
      id: "hos",
      title: "🏥 Institutional Trauma Centers",
      color: "#28a745",
      contacts: [
        { name: "PIMS Emergency (Islamabad)", phone: "(051) 9261170" },
        { name: "Mayo Hospital ER (Lahore)", phone: "(042) 99211100" },
        { name: "JPMC Trauma Center (Karachi)", phone: "(021) 99201300" }
      ]
    }
  ];

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
      
      {/* Top Banner Alert */}
      <div style={{ backgroundColor: '#dc3545', color: 'white', padding: '25px', borderRadius: '8px', textAlign: 'center', marginBottom: '40px', boxShadow: '0 4px 12px rgba(220,53,69,0.2)' }}>
        <h1 style={{ margin: 0, fontSize: '28px', letterSpacing: '0.5px' }}>🚨 EMERGENCY MEDICAL DASHBOARD (PAKISTAN)</h1>
        <p style={{ margin: '10px 0 0 0', fontSize: '16px', opacity: 0.9 }}>
          For immediate life-saving support or roadside medical rescue, dial <strong>1122</strong> from any telephone network.
        </p>
      </div>

      {/* Grid Layout containing all 4 Mandatory Sections */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '25px' 
      }}>
        
        {emergencyCategories.map((category) => {
          const isCurrentCardHovered = hoveredCardId === category.id;
          
          return (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredCardId(category.id)}
              onMouseLeave={() => setHoveredCardId(null)}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                padding: '20px',
                border: `1px solid ${isCurrentCardHovered ? category.color : '#e0e0e0'}`,
                boxShadow: isCurrentCardHovered ? '0 10px 20px rgba(0,0,0,0.1)' : '0 2px 5px rgba(0,0,0,0.03)',
                
                // Section 5: Card Zoom Effect & Hover Effect Smooth Transitions
                transform: isCurrentCardHovered ? 'translateY(-5px) scale(1.03)' : 'translateY(0) scale(1)',
                transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                cursor: 'pointer'
              }}
            >
              {/* Category Header */}
              <h3 style={{ 
                marginTop: 0, 
                color: category.color, 
                borderBottom: `2px solid ${category.color}`, 
                paddingBottom: '10px',
                fontSize: '18px'
              }}>
                {category.title}
              </h3>

              {/* Contacts List inside Category */}
              <div style={{ marginTop: '15px' }}>
                {category.contacts.map((contact, index) => (
                  <div key={index} style={{ marginBottom: '12px', paddingBottom: '8px', borderBottom: index !== category.contacts.length - 1 ? '1px dashed #eee' : 'none' }}>
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '500', color: '#333' }}>
                      {contact.name}
                    </p>
                    <p style={{ margin: 0, fontSize: '15px', fontWeight: 'bold', color: category.color }}>
                      📞 {contact.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default EmergencyInfo;