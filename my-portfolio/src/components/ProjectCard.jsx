import { useState } from 'react';
import './style/ProjectCard.css';

function ProjectCard({ title, description, tags = [], githubLink, liveLink, imageUrl, videoUrl, activeTags = [], onTagClick, isStarred, onToggleStar }) {
  const [hovered, setHovered] = useState(false);
  // const videoSrc = videoUrl ? `${videoUrl}${videoUrl.includes('?') ? '&' : '?'}autoplay=1&mute=1` : null;

  return (
    <div
      className={`project-card ${isStarred ? 'starred' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      
      {/* Top action bar on the card */}
      <div className="card-header">
        <img src="https://cdn-icons-png.magnific.com/256/18030/18030829.png?semt=ais_white_label" alt="Folder icon" className="folder-icon" />
        <button
          type="button"
          className={`star-button ${isStarred ? 'active' : ''}`}
          onClick={onToggleStar}
          aria-pressed={isStarred}
          aria-label={isStarred ? 'Unstar project' : 'Star project'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isStarred ? '#fbbf24' : 'none'} stroke={isStarred ? '#fbbf24' : 'currentColor'} strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>

      </div>

      {/* Main content body */}
      <div className="card-body">
        <h3 className="card-title">{title}</h3>

        {(imageUrl || videoUrl) && (
          <div className={`card-media ${hovered ? 'open' : ''}`}>
            {imageUrl && <img src={imageUrl} alt={`${title} screenshot`} />}
            {hovered && videoUrl && (
              videoUrl.includes('youtube.com/embed')
                ? <iframe
                    src={`${videoUrl}?autoplay=1&mute=1`}
                    title={title}
                    allow="autoplay; encrypted-media"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                : <video src={videoUrl} autoPlay muted loop playsInline />
            )}
          </div>
        )}

        <p className="card-description">{description}</p>
      </div>

      {/* Dynamic pill tags list (Feels like a Python list mapping) */}
      <div className="card-tags">
        {tags.map(tag => (
          <button
            key={tag}
            type="button"
            className={`tag-pill ${activeTags.includes(tag) ? 'active' : ''}`}
            onClick={() => onTagClick?.(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* External action paths */}
      <div className="card-links">
        {githubLink && <a href={githubLink} target="_blank" rel="noreferrer" className="link-icon">Code ↗</a>}
        {liveLink && <a href={liveLink} target="_blank" rel="noreferrer" className="link-btn">Live Demo</a>}
      </div>

    </div>
  );
}

export default ProjectCard;
