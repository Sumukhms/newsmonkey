import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3">
      <p>© {new Date().getFullYear()} WorldNews. All rights reserved.</p>
      <p>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-light">
          GitHub
        </a>{' '}
        |{' '}
        <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="text-light">
          Powered by NewsAPI
        </a>
      </p>
    </footer>
  );
}

export default Footer;