function PostCard({
    post,
    setSelectedPost,
  }) {
    return (
      <div className="post-card">
        <img
          src={`https://picsum.photos/400/200?random=${post.id}`}
          alt={post.title}
          className="post-image"
        />
  
        <h2 className="post-title">
          {post.title}
        </h2>
  
        <p className="post-body">
          {post.body.length > 120
            ? `${post.body.slice(0, 120)}...`
            : post.body}
        </p>
  
        <div className="tags">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="tag"
            >
              #{tag}
            </span>
          ))}
        </div>
  
        <div className="post-footer">
          <span>
            ❤️ {post.reactions.likes}
          </span>
  
          <span>
            👁️ {post.views}
          </span>
        </div>
        <button
  className="read-btn"
  onClick={() =>
    setSelectedPost({
      ...post,
      image: `https://picsum.photos/400/200?random=${post.id}`,
    })
  }
>
  Read More →
</button>
      </div>
    );
  }
  
  export default PostCard;