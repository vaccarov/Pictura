# Moment

"Moment" is a mobile application built with React Native and Expo, designed to explore and discover beautiful photos from Unsplash API.

## Important Note
Because of the Unsplash free API limitations, there is a limit of 50 API calls per hour (each image have a small and a big version when you click on it). Because of this, when scrolling down, you will soon get a 403 error shown in snackbar. This is intended and would not show up with commercial use of Unsplash.
* I kept using this service because of quality photos and the search by keywords and color.
* I can easily use another unlimited free API service, but we would lose the ability to search for keywords

### Presentation of Moment

<img src="./assets/presentation.gif" />

## Features

- **First-Launch Helper:** A welcoming modal dialog appears on the first launch to guide the user.
- **Photo Search:** Search for photos by keywords and filter them by color.
- **Infinite Scrolling:** Continuously load more photos as you scroll.
- **Dynamic Layout:** Adjust the number of columns in the photo grid using a pinch gesture.
- **Internationalization (i18n):** Supports multiple languages (Japanese/English/French) for a localized user experience.
- **Intuitive User Interface:** A clean and responsive design for seamless photo browsing.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (LTS version recommended)
- npm (comes with Node.js) or Yarn
- Expo CLI:
  ```bash
  npm install -g expo-cli
  # or
  yarn global add expo-cli
  ```

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd Moment
    ```
    (Note: Replace `<repository_url>` with the actual URL of your Git repository if you are cloning it from a remote source.)

2.  **Create a `.env` file:**
    Create a file named `.env` in the root directory of the project and add your Unsplash API key:
    ```
    UNSPLASH_ACCESS_KEY=YOUR_UNSPLASH_ACCESS_KEY
    ```
    Replace `YOUR_UNSPLASH_ACCESS_KEY` with your actual Unsplash API access key.

3.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Application

1.  **Start the Expo development server:**
    ```bash
    npm start
    # or
    yarn start
    ```
    This will open a new tab in your browser with the Expo Dev Tools and show a QR code in your terminal.

2.  **Run on a device or emulator:**

    -   **To run on an Android Emulator:**
        1.  Make sure you have an Android emulator installed and running.
        2.  Press `a` in the terminal where the Expo server is running.

    -   **To run on the iOS Simulator:**
        1.  Make sure you have Xcode and the iOS Simulator installed.
        2.  Press `i` in the terminal where the Expo server is running.

    -   **To run on a physical device (iOS or Android):**
        1.  Download the **Expo Go** app from the App Store or Google Play Store.
        2.  Scan the QR code displayed in the terminal using the Expo Go app.

The application should now be running on your selected device or emulator.

## Technical Implementation

This section provides details on some of the technical choices made during the development of the application.

### Error Handling
The application includes robust error handling for API requests to Unsplash. It gracefully manages various HTTP error codes (e.g., 400, 401, 403) and network issues, displaying user-friendly snackbar messages to inform the user of any problems. This is implemented via Axios interceptors to centralize the error handling logic.

### Centralized Constants
To maintain a clean and maintainable codebase, all application-wide constants are centralized in `constants/Constants.ts`. This includes values such as initial search terms, layout dimensions, and color palettes, making it easy to manage and update these values from a single location.

### String Typing
The project uses string literal types for specific sets of string values, such as error messages or color names. This approach enhances type safety by ensuring that only valid strings are used in specific contexts, which helps prevent bugs and improves code clarity.

### Cache Handling
Photos are stored into memory in order to avoid to redownload the same picture again on app restart, or if you search using a previously searched keyword.

## Assomption:

User wants an app that show photos of vegetables.
He wants to see random sorting of vegatable, and be able to filter and search for specific one (name, color etc...)

Note that I initially made 2 tabs (see steps below), but the same result can be achieve with a better UI using action buttons on the main screen.
Also note that I fully rely on a free API (Unsplash) in order to fetch and filter images based on keywords and color

## Steps:

#### Already achieved

* Boilerplate typescript app
* set project configuration
* Create 2 tabs Home and search
* show placeholders images in 3 rows like instagram
* click on image shows it in a popup
* handle cache to avoid redownloading images
* Modal backdrop should fill the entire screen
* Slide images from the popup
* Remove tabs, search can be done in one page
* Add + icon on bottom right that triggers search layer
* pinch to zoom change the grid disposition
* first opening helper
* translate raw text
* Search by color
* create readme

## Remains to be done
* All clear !

```
Why did the developer go broke? Because he used up all his cache
```

## code and UI improvments:
* lint code
* clear separation of css, unification of style/colors/* paddings/margins using constants