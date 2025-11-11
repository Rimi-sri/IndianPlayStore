export default function AppCard({ app, onOpen }) {
  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 ? '✨' : '')
  }

  return (
    <div className="app-card fade-in">
      <div className="app-icon">{app.icon}</div>
      <div className="app-info">
        <h3 className="app-name">{app.name}</h3>
        <span className="app-category">{app.category}</span>
        <p className="app-description">{app.description}</p>
        <div className="app-rating">
          <span className="stars">{renderStars(app.rating)}</span>
          <span className="rating-text">{app.rating} ({app.reviews} reviews)</span>
        </div>
        <button 
          className="app-button" 
          onClick={() => onOpen(app)}
        >
          View App
        </button>
      </div>
    </div>
  )
}
