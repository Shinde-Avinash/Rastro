const articles = [
  {
      id: 1,
      title: "The Art of Sourdough: A Baker's Journey",
      excerpt: "Discover the secrets behind the perfect loaf. From starter maintenance to the final bake, we explore the science and soul of sourdough bread making.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop",
      author: "Elena Rossi",
      date: "Oct 12, 2025",
      readTime: "5 min read"
  },
  {
      id: 2,
      title: "Sustainable Seafood: Why it Matters",
      excerpt: "Understanding the impact of our choices. How choosing sustainable seafood helps preserve our oceans for future generations.",
      image: "https://images.unsplash.com/photo-1615141982880-19ed7e6642ba?q=80&w=800&auto=format&fit=crop",
      author: "Markus Chen",
      date: "Oct 08, 2025",
      readTime: "8 min read"
  },
  {
      id: 3,
      title: "Coffee Culture: Bean to Cup",
      excerpt: "A deep dive into the world of specialty coffee. Exploring origins, processing methods, and the art of the perfect pour-over.",
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
      author: "Sarah James",
      date: "Sep 28, 2025",
      readTime: "6 min read"
  },
  {
      id: 4,
      title: "Plant-Based Fine Dining",
      excerpt: "How chefs are redefining luxury cuisine with vegetables at the center of the plate.",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
      author: "Chef Antoine",
      date: "Sep 20, 2025",
      readTime: "4 min read"
  }
];

import { useState } from 'react';

const Article = () => {
    const [selectedArticle, setSelectedArticle] = useState(null);

    return (
      <div style={{color: 'var(--text-primary)', maxWidth: '900px', margin: '0 auto', paddingBottom: '40px'}}>
        <h1 style={{fontSize: '2.5rem', marginBottom: '2rem'}}>Latest Articles</h1>
        
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
            {articles.map(article => (
                <div key={article.id} style={{
                    backgroundColor: 'var(--bg-sidebar)', 
                    borderRadius: '15px', 
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                    <div style={{width: '100%', height: '300px', overflow: 'hidden'}}>
                         <img 
                            src={article.image} 
                            alt={article.title} 
                            style={{width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s'}} 
                            onMouseOver={e => e.target.style.transform = 'scale(1.05)'}
                            onMouseOut={e => e.target.style.transform = 'scale(1)'}
                         />
                    </div>
                    
                    <div style={{padding: '2rem'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)'}}>
                            <span>By {article.author}</span>
                            <span>{article.date} · {article.readTime}</span>
                        </div>
                        <h2 style={{marginBottom: '1rem', fontSize: '1.8rem', color: '#ffc107'}}>{article.title}</h2>
                        <p style={{color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                            {article.excerpt}
                        </p>
                        <button 
                            onClick={() => setSelectedArticle(article)}
                            style={{
                                padding: '10px 25px', 
                                color: 'black', 
                                background: 'var(--primary-color, #ffc107)', 
                                border: 'none',
                                borderRadius: '25px',
                                fontWeight: 'bold',
                                cursor: 'pointer'
                            }}
                        >
                            Read Full Article
                        </button>
                    </div>
                </div>
            ))}
        </div>

        {selectedArticle && (
            <div 
                style={{
                    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
                    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(5px)',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000
                }}
                onClick={() => setSelectedArticle(null)}
            >
                <div 
                    onClick={e => e.stopPropagation()}
                    style={{
                        backgroundColor: 'var(--bg-card)', width: '80%', maxWidth: '800px', maxHeight: '90vh', 
                        overflowY: 'auto', borderRadius: '20px', padding: '3rem', position: 'relative'
                    }}
                >
                    <button 
                        onClick={() => setSelectedArticle(null)}
                        style={{
                            position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', 
                            color: 'white', fontSize: '1.5rem', cursor: 'pointer'
                        }}
                    >✕</button>
                    
                    <img src={selectedArticle.image} style={{width: '100%', height: '300px', objectFit: 'cover', borderRadius: '15px', marginBottom: '2rem'}} />
                    
                    <h1 style={{fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.2}}>{selectedArticle.title}</h1>
                    <div style={{color: 'var(--text-secondary)', marginBottom: '2rem'}}>
                        By <span style={{color: '#ffc107'}}>{selectedArticle.author}</span> · {selectedArticle.date}
                    </div>
                    
                    <div style={{fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd'}}>
                        <p style={{marginBottom: '1.5rem'}}>{selectedArticle.excerpt}</p>
                        <p style={{marginBottom: '1.5rem'}}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <h3 style={{color: '#ffc107', marginTop: '2rem', marginBottom: '1rem'}}>The Secret Ingredient</h3>
                        <p style={{marginBottom: '1.5rem'}}>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <p>
                             Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                        </p>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
};
export default Article;
