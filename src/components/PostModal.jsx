function PostModal({
    post,
    onClose,
    dark,
  }) {
    if (!post) return null;
  
    return (
      <div
        className="modal-overlay"
        onClick={onClose}
      >
        <div
          className={`modal ${
            dark ? "modal-dark" : ""
          }`}
          onClick={(e) =>
            e.stopPropagation()
          }
        >
          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>
  
          <img
  src={post.image}
  alt={post.title}
  className="modal-image"
/>
  
          <h2>{post.title}</h2>
  
          <p>{post.body}</p>
  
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
        </div>
      </div>
    );
  }
  
  export default PostModal;