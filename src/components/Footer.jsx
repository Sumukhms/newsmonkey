import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3">
      <p>© 2025 WorldNews. All rights reserved.</p>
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
