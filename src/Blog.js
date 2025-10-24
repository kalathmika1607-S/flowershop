const blogPosts = [
  {
    title: '5 Ways to Surprise with Flowers',
    date: 'July 18, 2025',
    image: '/Images/gift.jpg',
    summary: 'Discover creative ways to make someone’s day brighter using flowers.',
  },
  {
    title: 'The Language of Flowers',
    date: 'July 10, 2025',
    image: '/images/language.jpg',
    summary: 'Learn what different flowers symbolize — perfect for gifting with meaning.',
  },
  {
    title: 'DIY Flower Arrangements at Home',
    date: 'June 29, 2025',
    image: '/Images/DIY.jpg',
    summary: 'Step-by-step tips for creating beautiful flower arrangements at home.',
  },
];
const Blog = () => {
  return (
    <div className="blog-page">
      <h1>Our Flower Blog 🌷</h1>
      <div className="blog-list">
        {blogPosts.map((post, index) => (
          <div className="blog-card" key={index}>
            <img src={post.image} alt={post.title} className="blog-img" />
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p className="date">{post.date}</p>
              <p>{post.summary}</p>
              <button className="read-more">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;