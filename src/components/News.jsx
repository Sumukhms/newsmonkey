import React, { useState, useEffect, useCallback } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = ({ country = 'us', category = 'general', pageSize = 8 }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const apiKey = process.env.REACT_APP_NEWS_API_KEY;

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const updateNews = useCallback(async () => {
    setLoading(true);

    // --- Caching Logic Start ---
    const cacheKey = `${category}-${country}`;
    const cachedData = localStorage.getItem(cacheKey);
    const cacheTime = 15 * 60 * 1000; // 15 minutes in milliseconds

    if (cachedData) {
      const { articles: cachedArticles, totalArticles, timestamp } = JSON.parse(cachedData);
      // Check if cache is still fresh
      if (new Date().getTime() - timestamp < cacheTime) {
        setArticles(cachedArticles);
        setTotalResults(totalArticles);
        setLoading(false);
        setPage(1); // Reset page for infinite scroll
        return; // Use cached data and stop here
      }
    }
    // --- Caching Logic End ---

    const url = `https://gnews.io/api/v4/top-headlines?country=${country}&topic=${category}&token=${apiKey}&page=1&max=${pageSize}`;
    
    try {
      let data = await fetch(url);
      let parsedData = await data.json();

      if (parsedData.articles) {
        setArticles(parsedData.articles);
        setTotalResults(parsedData.totalArticles || 0);

        // --- Save new data to cache ---
        const dataToCache = {
          articles: parsedData.articles,
          totalArticles: parsedData.totalArticles,
          timestamp: new Date().getTime()
        };
        localStorage.setItem(cacheKey, JSON.stringify(dataToCache));
      } else {
        // Handle cases where the API returns an error
        setArticles([]);
        setTotalResults(0);
      }
    } catch (error) {
      console.error("Failed to fetch news:", error);
      setArticles([]);
      setTotalResults(0);
    }
    
    setLoading(false);
    setPage(1);
  }, [country, category, pageSize, apiKey]);

  // ... (useEffect and fetchMoreData remain the same as the previous version)

  useEffect(() => {
    document.title = `${capitalizeFirstLetter(category)} - NewsMonkey`;
    updateNews();
  }, [category, updateNews]);

  const fetchMoreData = async () => {
    const url = `https://gnews.io/api/v4/top-headlines?country=${country}&topic=${category}&token=${apiKey}&page=${page + 1}&max=${pageSize}`;
    setPage(page + 1);
    let data = await fetch(url);
    let parsedData = await data.json();
    
    if (parsedData.articles) {
      setArticles(articles.concat(parsedData.articles));
      setTotalResults(parsedData.totalArticles);
    }
  };

  return (
    // ... JSX remains the same
    <>
      <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px' }}>
        NewsMonkey - Top {capitalizeFirstLetter(category)} Headlines
      </h1>
      {loading && <Spinner />}
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles.filter(Boolean).map((article) => {
              return (
                <div className="col-md-4" key={article.url}>
                  <NewsItem
                    title={article.title ? article.title.slice(0, 45) : ''}
                    description={article.description ? article.description.slice(0, 88) : ''}
                    imageUrl={article.image}
                    newsUrl={article.url}
                    author={article.source.name}
                    date={article.publishedAt}
                    source={article.source.name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};

export default News;