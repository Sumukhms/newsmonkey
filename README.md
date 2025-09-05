# NewsMonkey - A React News Application

NewsMonkey is a simple and user-friendly news application that provides you with the latest headlines from various categories. Built with React, this project is an excellent example of a modern, single-page web application that fetches data from a third-party API.

## About The Project

This application is designed to be a one-stop-shop for your daily news. It features a clean and intuitive interface, allowing you to browse through different news categories with ease. The infinite scroll feature ensures a seamless reading experience, and the top-loading bar provides visual feedback as you navigate through the app.

### Features

  * **Browse by Category:** Get the latest news from a variety of categories, including Business, Entertainment, Health, Science, Sports, and Technology.
  * **Infinite Scroll:** Seamlessly load more news articles as you scroll down the page.
  * **Responsive Design:** Enjoy a great user experience on any device, whether you're on a desktop, tablet, or smartphone.
  * **Top-Loading Bar:** A progress bar at the top of the page provides visual feedback when new content is being loaded.

### Tech Stack

  * **Frontend:**
      * React
      * React Router
      * Bootstrap for styling
  * **API:**
      * NewsAPI for fetching news articles

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

  * Node.js and npm (or yarn)
  * A NewsAPI key

### Installation & Setup

1.  **Clone the repository:**

    ```sh
    git clone https://github.com/Sumukhms/newsmonkey.git
    ```

2.  **Install dependencies:**

    ```sh
    npm install
    ```

3.  **Get your NewsAPI key:**

      * Go to [newsapi.org](https://newsapi.org/) and sign up for a free developer account.
      * Once you have your API key, create a `.env.local` file in the root of the project.

4.  **Set up your environment variables:**

      * In the `.env.local` file, add your API key like this:
        ```env
        REACT_APP_NEWS_API="your_api_key"
        ```

5.  **Start the development server:**

    ```sh
    npm start
    ```

    The application will be available at `http://localhost:3000`.

## API Usage

This project uses the [NewsAPI](https://newsapi.org/) to fetch the latest news articles. By signing up for a free developer account, you get access to a wide range of news sources and the ability to customize your news feed.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request
