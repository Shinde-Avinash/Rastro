import { useState } from 'react';
import { FaHeart, FaComment, FaShare, FaPaperPlane } from 'react-icons/fa';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const initialFeedData = [
    {
        id: 1,
        user: "Sarah Johnson",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        time: "2 hours ago",
        content: "Just had the most amazing dinner at Rastro! The Truffle Pasta was absolutely divine. Definitely coming back next week! 🍝🍷",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800&auto=format&fit=crop",
        likes: 124,
        liked: false,
        commentsList: [
            { id: 1, user: "James D.", text: "Looks delicious! 😋", time: "1h ago" },
            { id: 2, user: "Emily R.", text: "I need to try this place ASAP.", time: "30m ago" }
        ]
    },
    {
        id: 2,
        user: "Chef Michael",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        time: "5 hours ago",
        content: "Fresh catch of the day! Getting ready for the dinner service. We have some beautiful Sea Bass tonight. Come and taste the freshness!",
        image: "https://images.unsplash.com/photo-1580959375935-3c740bccccf8?q=80&w=800&auto=format&fit=crop",
        likes: 256,
        liked: false,
        commentsList: [
            { id: 1, user: "Lisa M.", text: "Can't wait!", time: "4h ago" }
        ]
    },
    {
        id: 3,
        user: "Foodie Adventures",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        time: "1 day ago",
        content: "Cappuccino art on point this morning ☕️ The atmosphere here is just perfect for remote work.",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
        likes: 89,
        liked: false,
        commentsList: []
    }
];

const Feed = () => {
    const [posts, setPosts] = useState(initialFeedData);
    const [expandedComments, setExpandedComments] = useState(new Set()); // IDs of posts with open comments
    const [commentInputs, setCommentInputs] = useState({}); // Input text per post
    
    const { showNotification } = useNotification();
    const { user } = useAuth();

    const handleLike = (id) => {
        setPosts(posts.map(post => {
            if (post.id === id) {
                return {
                    ...post,
                    likes: post.liked ? post.likes - 1 : post.likes + 1,
                    liked: !post.liked
                };
            }
            return post;
        }));
    };

    const handleShare = (id) => {
        navigator.clipboard.writeText(`https://rastro.com/feed/${id}`);
        showNotification("Link copied to clipboard!", "success");
    };

    const toggleComments = (id) => {
        setExpandedComments(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const handleInputChange = (postId, text) => {
        setCommentInputs(prev => ({...prev, [postId]: text}));
    };

    const handlePostComment = (postId) => {
        const text = commentInputs[postId];
        if (!text || !text.trim()) return;

        if (!user) {
            showNotification("Please login to comment", "error");
            return;
        }

        const newComment = {
            id: Date.now(),
            user: user.name || "User",
            text: text,
            time: "Just now"
        };

        setPosts(posts.map(post => {
            if (post.id === postId) {
                return {
                    ...post,
                    commentsList: [...post.commentsList, newComment]
                };
            }
            return post;
        }));

        setCommentInputs(prev => ({...prev, [postId]: ""}));
        showNotification("Comment posted!", "success");
    };

    return (
      <div style={{color: 'var(--text-primary)', maxWidth: '700px', margin: '0 auto', paddingBottom: '40px'}}>
         <h1 style={{fontSize: '2.5rem', marginBottom: '2rem'}}>Social Feed</h1>
         
         {posts.map(post => (
             <div key={post.id} style={{backgroundColor: 'var(--bg-sidebar)', padding: '0', borderRadius: '15px', marginBottom: '2rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)'}}>
                 <div style={{padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px'}}>
                     <img src={post.avatar} alt={post.user} style={{width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--primary-color, #ffc107)'}} />
                     <div>
                         <h4 style={{fontSize: '1.1rem'}}>{post.user}</h4>
                         <span style={{color: 'var(--text-secondary)', fontSize: '0.8rem'}}>{post.time}</span>
                     </div>
                 </div>
                 
                 <div style={{padding: '0 1.5rem 1rem 1.5rem'}}>
                    <p style={{fontSize: '1rem', lineHeight: '1.5', marginBottom: '1rem'}}>{post.content}</p>
                 </div>

                 {post.image && (
                     <div style={{width: '100%', height: '400px'}}>
                         <img src={post.image} alt="Post content" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                     </div>
                 )}

                 <div style={{padding: '1.5rem', display: 'flex', gap: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)'}}>
                     <button 
                        onClick={() => handleLike(post.id)}
                        style={{
                            background: 'none', 
                            border: 'none', 
                            color: post.liked ? '#ff4444' : 'var(--text-secondary)', 
                            display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '1rem',
                            transition: 'color 0.2s'
                        }}
                     >
                         <FaHeart /> {post.likes}
                     </button>
                     <button 
                        onClick={() => toggleComments(post.id)}
                        style={{background: 'none', border: 'none', color: expandedComments.has(post.id) ? 'var(--primary-color, #ffc107)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '1rem'}}
                     >
                         <FaComment /> {post.commentsList.length}
                     </button>
                     <button 
                        onClick={() => handleShare(post.id)}
                        style={{background: 'none', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '1rem', marginLeft: 'auto'}}
                     >
                         <FaShare /> Share
                     </button>
                 </div>

                 {/* Comment Section */}
                 {expandedComments.has(post.id) && (
                     <div style={{padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(0,0,0,0.2)'}}>
                         <div style={{marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                             {post.commentsList.map(comment => (
                                 <div key={comment.id} style={{display: 'flex', gap: '10px'}}>
                                     <div style={{
                                            fontWeight: 'bold', color: 'var(--primary-color, #ffc107)', 
                                            minWidth: '70px', fontSize: '0.9rem'
                                     }}>
                                         {comment.user}
                                     </div>
                                     <div style={{flex: 1}}>
                                         <span style={{color: '#ddd', fontSize: '0.95rem'}}>{comment.text}</span>
                                         <div style={{fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px'}}>{comment.time}</div>
                                     </div>
                                 </div>
                             ))}
                             {post.commentsList.length === 0 && <div style={{color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.9rem'}}>No comments yet. Be the first!</div>}
                         </div>
                         
                         <div style={{display: 'flex', gap: '10px'}}>
                             <input 
                                type="text" 
                                placeholder={user ? "Write a comment..." : "Login to comment"} 
                                value={commentInputs[post.id] || ""}
                                onChange={(e) => handleInputChange(post.id, e.target.value)}
                                disabled={!user}
                                style={{
                                    flex: 1, 
                                    padding: '10px', 
                                    borderRadius: '20px', 
                                    border: '1px solid rgba(255,255,255,0.1)', 
                                    backgroundColor: 'rgba(255,255,255,0.05)', 
                                    color: 'white',
                                    outline: 'none'
                                }}
                                onKeyDown={(e) => {
                                    if(e.key === 'Enter') handlePostComment(post.id);
                                }}
                             />
                             <button 
                                onClick={() => handlePostComment(post.id)}
                                disabled={!user || !commentInputs[post.id]}
                                style={{
                                    background: 'var(--primary-color, #ffc107)', 
                                    border: 'none', 
                                    width: '40px', 
                                    height: '40px', 
                                    borderRadius: '50%', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    cursor: (user && commentInputs[post.id]) ? 'pointer' : 'not-allowed',
                                    opacity: (user && commentInputs[post.id]) ? 1 : 0.5,
                                    color: 'black'
                                }}
                             >
                                 <FaPaperPlane size={14} />
                             </button>
                         </div>
                     </div>
                 )}
             </div>
         ))}
      </div>
    );
};
export default Feed;
