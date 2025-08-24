import React, { Component } from 'react';

export class NewsItem extends Component {
  render() {
    let { title, description, imageUrl, newsUrl, author, date } = this.props;
    return (
      <div className="my-3">
        <div className="card news-card" style={{ border: '1px solid #ddd', borderRadius: '10px', overflow: 'hidden' }}>
          <img
            src={imageUrl ? imageUrl : "https://via.placeholder.com/300x200?text=No+Image+Available"}
            className="card-img-top"
            alt="News"
            style={{ height: '200px', objectFit: 'cover' }}
          />
          <div className="card-body">
            <h5 className="card-title" style={{ fontWeight: 'bold', color: '#343a40' }}>{title}...</h5>
            <p className="card-text" style={{ color: '#555' }}>{description}...</p>
            <p className="card-text">
              <small className="text-muted">
                By {author ? author : "Unknown"} on {new Date(date).toGMTString()}
              </small>
            </p>
            <a href={newsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-dark">
              Read more
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;