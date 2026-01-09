import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [stats, setStats] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Review Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const { addToCart } = useCart();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { showNotification } = useNotification();
  const { user } = useAuth();
  const { searchQuery } = useSearch();

  const handleAddToCart = (item) => {
      if (!user) {
          showNotification('Please login to place an order', 'error');
          navigate('/login');
          return;
      }
      addToCart(item);
      showNotification(`${item.name} added to cart!`, 'success');
      setSelectedItem(null); // Optional: close modal on add
  };

  const handleToggleFavorite = (item) => {
      if (!user) {
          showNotification('Please login to save favorites', 'error');
          navigate('/login');
          return;
      }
      if (isFavorite(item.id)) {
          removeFavorite(item.id);
          showNotification(`${item.name} removed from favorites`, 'info');
      } else {
          addFavorite(item);
          showNotification(`${item.name} added to favorites`, 'success');
      }
  };

  const handleSubmitReview = async () => {
    if (!user) {
        showNotification('Please login to review', 'error');
        navigate('/login');
        return;
    }
    if (!newReview.comment.trim()) {
        showNotification('Please write a comment', 'error');
        return;
    }

    try {
        await axios.post('http://localhost:5000/api/reviews', {
            user_name: user.name,
            user_avatar: user.avatar || "https://randomuser.me/api/portraits/lego/1.jpg",
            rating: newReview.rating,
            comment: newReview.comment
        });
        
        showNotification('Review submitted successfully!', 'success');
        setShowReviewModal(false);
        setNewReview({ rating: 5, comment: '' });
        
        // Refresh reviews
        const res = await axios.get('http://localhost:5000/api/reviews');
        setReviews(res.data);
    } catch (error) {
        console.error("Error submitting review", error);
        showNotification('Failed to submit review', 'error');
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingRes, menuRes, statsRes, reviewsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/trending-foods'),
          axios.get('http://localhost:5000/api/menu-items'),
          axios.get('http://localhost:5000/api/stats'),
          axios.get('http://localhost:5000/api/reviews')
        ]);

        setTrending(trendingRes.data);
        setMenuItems(menuRes.data);
        setStats(statsRes.data);
        setReviews(reviewsRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      }
    };
    fetchData();
  }, []);

  // Filter items based on search query
  const filteredTrending = trending.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMenu = menuItems.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset pagination when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Logic for displaying current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMenuItems = filteredMenu.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredMenu.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const chartData = {
    labels: stats.map(s => s.label),
    datasets: [
      {
        data: stats.map(s => s.value),
        backgroundColor: ['#00bcd4', '#ffc107', '#4caf50', '#f44336'],
        borderWidth: 0,
      },
    ],
  };



  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Trending Section */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
           <h2 style={{ fontSize: '1.2rem', fontWeight: '500' }}>Trending Foods</h2>

        </div>
        
        <div 
            style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                overflowX: 'auto', 
                paddingBottom: '10px',
                scrollbarWidth: 'none', // Firefox
                msOverflowStyle: 'none' // IE 10+
            }}
            className="hide-scrollbar" // We will add a style for chrome
        >
          <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
          {filteredTrending.map(item => (
            <div 
              key={item.id} 
              onClick={() => setSelectedItem(item)}
              style={{ 
                minWidth: '220px', 
                backgroundColor: 'var(--bg-card)', 
                borderRadius: '15px', 
                padding: '15px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '120px' }}>{item.name}</h3>
                  <span style={{ fontWeight: 'bold' }}>{item.price}</span>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: '2px', color: '#ffc107', margin: '5px 0', fontSize: '12px'}}>
                  {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lower Section Grid */}
      <section style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 2fr) 1fr', gap: '2rem' }}>
          
          {/* Menu List */}
          <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '15px' }}>
              {currentMenuItems.map(item => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedItem(item)}
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between', 
                        marginBottom: '1.5rem',
                        cursor: 'pointer',
                        padding: '10px',
                        borderRadius: '10px'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                      <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                          <img src={item.image_url} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                          <div>
                              <h4 style={{fontSize: '0.95rem'}}>{item.name}</h4>
                              <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{item.description}</p>
                          </div>
                      </div>
                      <span style={{fontWeight: '600'}}>{item.price} BDT</span>
                  </div>
              ))}
              
              {/* Pagination Controls */}
              {totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                      <button 
                        onClick={() => paginate(currentPage - 1)} 
                        disabled={currentPage === 1}
                        style={{
                            padding: '5px 10px', 
                            background: 'var(--bg-card)', 
                            color: currentPage === 1 ? '#666' : 'white', 
                            border: 'none', 
                            borderRadius: '5px',
                            cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                        }}
                      >
                          Prev
                      </button>
                      {[...Array(totalPages)].map((_, i) => (
                          <button 
                            key={i} 
                            onClick={() => paginate(i + 1)}
                            style={{
                                padding: '5px 10px',
                                background: currentPage === i + 1 ? 'var(--primary-color, #ffc107)' : 'var(--bg-card)',
                                color: currentPage === i + 1 ? 'black' : 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontWeight: currentPage === i + 1 ? 'bold' : 'normal'
                            }}
                          >
                              {i + 1}
                          </button>
                      ))}
                      <button 
                        onClick={() => paginate(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                        style={{
                            padding: '5px 10px', 
                            background: 'var(--bg-card)', 
                            color: currentPage === totalPages ? '#666' : 'white', 
                            border: 'none', 
                            borderRadius: '5px',
                            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                        }}
                      >
                          Next
                      </button>
                  </div>
              )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
               {/* Stats Chart */}
               <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '15px', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <div style={{width: '200px'}}>
                     {stats.length > 0 && <Pie data={chartData} options={{plugins: {legend: {position: 'left'}}}} />}
                   </div>
               </div>

               {/* Reviews */}
               <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '15px' }}>
                   <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
                       <h3>Facebook review</h3>
                       <div style={{display: 'flex', gap: '15px'}}>
                           <span 
                             onClick={() => setShowReviewModal(true)}
                             style={{fontSize: '0.8rem', color: '#ffc107', cursor: 'pointer', fontWeight: 'bold'}}
                           >
                               Write a review
                           </span>
                           <span 
                             onClick={() => navigate('/reviews')}
                             style={{fontSize: '0.8rem', color: '#00bcd4', cursor: 'pointer'}}
                           >
                               Read review
                           </span>
                       </div>
                   </div>
                   <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                       {reviews.slice(0, 1).map(review => (
                           <div key={review.id} style={{
                               display: 'flex', 
                               gap: '15px', 
                               backgroundColor: 'rgba(255,255,255,0.05)', 
                               padding: '1rem', 
                               borderRadius: '10px',
                               boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                           }}>
                               <img src={review.user_avatar} style={{width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover'}} />
                               <div style={{flex: 1}}>
                                   <div style={{fontWeight: 'bold', fontSize: '1rem', marginBottom: '2px'}}>{review.user_name}</div>
                                   <div style={{color: '#ffc107', fontSize: '0.8rem', marginBottom: '8px'}}>{[...Array(review.rating)].map((_,i) => <FaStar key={i}/>)}</div>
                                   <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.4'}}>{review.comment}</p>
                                   <div style={{fontSize: '0.75rem', color: '#666', marginTop: '8px', textAlign: 'right'}}>{new Date(review.created_at).toLocaleDateString()}</div>
                               </div>
                           </div>
                       ))}
                       {reviews.length > 1 && (
                           <button 
                             onClick={() => navigate('/reviews')}
                             style={{
                                 width: '100%',
                                 padding: '12px', 
                                 background: 'transparent',
                                 border: '1px solid var(--primary-color, #ffc107)',
                                 color: 'var(--primary-color, #ffc107)',
                                 borderRadius: '10px',
                                 cursor: 'pointer',
                                 fontWeight: 'bold',
                                 transition: 'all 0.2s'
                             }}
                             onMouseEnter={(e) => {
                                 e.target.style.background = 'var(--primary-color, #ffc107)';
                                 e.target.style.color = 'black';
                             }}
                             onMouseLeave={(e) => {
                                 e.target.style.background = 'transparent';
                                 e.target.style.color = 'var(--primary-color, #ffc107)';
                             }}
                           >
                               See all reviews
                           </button>
                       )}
                   </div>
               </div>
          </div>

      </section>


      {/* Food Details Modal */}
      {selectedItem && (
        <div 
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0,0,0,0.8)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
                backdropFilter: 'blur(5px)'
            }}
            onClick={() => setSelectedItem(null)}
        >
            <div 
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: 'var(--bg-card)',
                    width: '90%',
                    maxWidth: '800px',
                    height: '80%',
                    borderRadius: '20px',
                    display: 'flex',
                    flexDirection: 'row',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    position: 'relative',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}
            >
                {/* Close Button */}
                <button 
                    onClick={() => setSelectedItem(null)}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(0,0,0,0.5)',
                        border: 'none',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    ✕
                </button>

                {/* Left Side - Image */}
                <div style={{ flex: '1', position: 'relative' }}>
                    <img 
                        src={selectedItem.image_url} 
                        alt={selectedItem.name} 
                        style={{
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover'
                        }} 
                    />
                </div>

                {/* Right Side - Details */}
                <div style={{ flex: '1', padding: '3rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <span style={{ 
                            backgroundColor: 'var(--primary-color, #ffc107)', 
                            color: 'black', 
                            padding: '5px 12px', 
                            borderRadius: '15px', 
                            fontSize: '0.8rem', 
                            fontWeight: 'bold' 
                        }}>
                            {selectedItem.category || 'Popular'}
                        </span>
                        <h2 style={{ fontSize: '2.5rem', margin: '15px 0 10px 0', lineHeight: 1.1 }}>{selectedItem.name}</h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                             <div style={{display: 'flex', color: '#ffc107'}}>
                                 {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                             </div>
                             <span style={{ color: 'var(--text-secondary)' }}>(4.8/5.0)</span>
                        </div>
                    </div>

                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-color, #ffc107)' }}>
                        {selectedItem.price}
                    </div>

                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1.1rem' }}>
                        {selectedItem.description}
                    </p>

                    <div style={{ marginTop: 'auto', display: 'flex', gap: '15px' }}>
                        <button 
                            onClick={() => handleAddToCart(selectedItem)}
                            style={{
                                flex: 1,
                                padding: '15px',
                                backgroundColor: 'var(--primary-color, #ffc107)',
                                border: 'none',
                                borderRadius: '10px',
                                fontWeight: 'bold',
                                fontSize: '1.1rem',
                                cursor: 'pointer',
                                color: 'black'
                            }}
                        >
                            Order Now
                        </button>
                        <button 
                            onClick={() => handleToggleFavorite(selectedItem)}
                            style={{
                                padding: '15px 20px',
                                backgroundColor: isFavorite(selectedItem.id) ? '#ff4444' : 'transparent',
                                border: isFavorite(selectedItem.id) ? 'none' : '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                color: 'white',
                                fontSize: '1.5rem',
                                transition: 'all 0.2s'
                            }}
                        >
                            {isFavorite(selectedItem.id) ? '♥' : '♡'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
          <div style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center',
              zIndex: 1000
          }} onClick={() => setShowReviewModal(false)}>
              <div style={{
                  backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '15px', width: '90%', maxWidth: '500px'
              }} onClick={e => e.stopPropagation()}>
                  <h2 style={{marginBottom: '1.5rem'}}>Write a Review</h2>
                  
                  <div style={{marginBottom: '1rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem'}}>Rating</label>
                      <div style={{display: 'flex', gap: '5px'}}>
                          {[1,2,3,4,5].map(star => (
                              <FaStar 
                                key={star} 
                                size={24}
                                color={star <= newReview.rating ? '#ffc107' : '#555'}
                                style={{cursor: 'pointer'}}
                                onClick={() => setNewReview({...newReview, rating: star})}
                              />
                          ))}
                      </div>
                  </div>

                  <div style={{marginBottom: '1.5rem'}}>
                      <label style={{display: 'block', marginBottom: '0.5rem'}}>Comment</label>
                      <textarea 
                        rows="4" 
                        style={{
                            width: '100%', padding: '10px', borderRadius: '10px', 
                            backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                            color: 'white', outline: 'none'
                        }}
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                        placeholder="Share your experience..."
                      ></textarea>
                  </div>

                  <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
                      <button 
                        onClick={() => setShowReviewModal(false)}
                        style={{background: 'transparent', border: '1px solid #555', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer'}}
                      >
                          Cancel
                      </button>
                      <button 
                        onClick={handleSubmitReview}
                        style={{background: 'var(--primary-color, #ffc107)', border: 'none', color: 'black', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'}}
                      >
                          Submit Review
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default Dashboard;
