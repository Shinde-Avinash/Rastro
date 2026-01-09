import { useState } from 'react';
import { FaPlay, FaClock } from 'react-icons/fa';

const guides = [
    {
        id: 1,
        title: "Mastering the Perfect Steak",
        description: "Learn the secrets of temperature control, searing, and testing for doneness without a thermometer.",
        thumbnail: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
        duration: "12:45",
        videoId: "nSwEQ5t4e80" // Gordon Ramsay Steak
    },
    {
        id: 2,
        title: "Knife Skills 101",
        description: "Essential cutting techniques every home cook should know. Safe, fast, and precise chopping.",
        thumbnail: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=800&auto=format&fit=crop",
        duration: "08:30",
        videoId: "G-Fg7l7G1zw" // Jamie Oliver Knife Skills
    },
    {
        id: 3,
        title: "Wine Pairing Basics",
        description: "How to match wines with food to enhance flavors. Red vs White, Sweet vs Dry.",
        thumbnail: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop",
        duration: "15:20",
        videoId: "q5q4pBjJzzY" // Wine Folly
    },
    {
        id: 4,
        title: "Homemade Pasta from Scratch",
        description: "Forget dried pasta. Making fresh pasta is easier than you think and tastes incredible.",
        thumbnail: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop",
        duration: "22:15",
        videoId: "zOmdg26K2mU" // Pasta
    }
];

const Guide = () => {
    const [playingVideo, setPlayingVideo] = useState(null);

    return (
      <div style={{color: 'var(--text-primary)', paddingBottom: '40px'}}>
         <h1 style={{fontSize: '2.5rem', marginBottom: '1rem'}}>Culinary Guides</h1>
         <p style={{color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.2rem'}}>Master your kitchen with these expert video tutorials.</p>
         
         <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem'}}>
             {guides.map(guide => (
                 <div key={guide.id} style={{backgroundColor: 'var(--bg-sidebar)', padding: '0', borderRadius: '15px', overflow: 'hidden', transition: 'transform 0.2s', cursor: 'pointer'}}
                      onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                      onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                      onClick={() => setPlayingVideo(guide.videoId)}
                 >
                     <div style={{position: 'relative', height: '180px'}}>
                         <img src={guide.thumbnail} alt={guide.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                         <div style={{
                             position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                             background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                         }}>
                             <div style={{
                                 width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', 
                                 display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color, #ffc107)'
                             }}>
                                 <FaPlay size={20} style={{marginLeft: '4px'}}/>
                             </div>
                         </div>
                         <div style={{
                             position: 'absolute', bottom: '10px', right: '10px', 
                             background: 'rgba(0,0,0,0.8)', color: 'white', padding: '2px 8px', borderRadius: '5px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px'
                         }}>
                             <FaClock size={12}/> {guide.duration}
                         </div>
                     </div>
                     <div style={{padding: '1.5rem'}}>
                         <h3 style={{marginBottom: '10px', fontSize: '1.2rem'}}>{guide.title}</h3>
                         <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5'}}>{guide.description}</p>
                     </div>
                 </div>
             ))}
         </div>

         {/* Video Modal */}
         {playingVideo && (
             <div 
                 style={{
                     position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
                     backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000
                 }}
                 onClick={() => setPlayingVideo(null)}
             >
                 <div style={{width: '80%', maxWidth: '900px', aspectRatio: '16/9', position: 'relative'}}>
                     <button 
                         onClick={() => setPlayingVideo(null)}
                         style={{
                             position: 'absolute', top: '-40px', right: 0, background: 'none', border: 'none', 
                             color: 'white', fontSize: '2rem', cursor: 'pointer'
                         }}
                     >✕</button>
                     <iframe 
                         width="100%" 
                         height="100%" 
                         src={`https://www.youtube.com/embed/${playingVideo}?autoplay=1`} 
                         title="YouTube video player" 
                         frameBorder="0" 
                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                         allowFullScreen
                         style={{borderRadius: '10px'}}
                     ></iframe>
                 </div>
             </div>
         )}
      </div>
    );
};
export default Guide;
