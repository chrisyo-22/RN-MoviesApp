# 🎬 MovieApp - React Native Cinema Discovery App

A comprehensive React Native application for discovering movies, viewing details, finding theatres, and exploring cinema options across Canadian cities. Built with Expo and featuring a modern, intuitive interface for movie enthusiasts.

## 📱 Features

### 🏠 Core Functionality
- **Movie Discovery**: Browse extensive movie catalog with detailed information
- **Movie Details**: View comprehensive movie information including trailers, cast, ratings, and synopsis
- **Theatre Finder**: Locate nearby cinemas with pricing and amenities
- **City Selection**: Browse movies and theatres across Canadian cities
- **Search & Filter**: Advanced search functionality for movies and locations
- **Video Player**: Integrated video player for movie trailers and previews

### 🎯 Key Screens
- **Home Screen**: Featured movies, recommendations, and quick navigation
- **Movie Detail**: Full movie information with video trailers
- **Theatre Listing**: Cinema locations with detailed information
- **City Selection**: Alphabetical city browser with popular locations
- **Search**: Comprehensive search across movies and locations
- **Now Playing & Upcoming**: Categorized movie browsing

### 🛠 Technical Features
- **Redux State Management**: Centralized state management with Redux Toolkit
- **Navigation**: Multi-stack navigation with React Navigation v7
- **Responsive Design**: Optimized for various screen sizes
- **Video Integration**: Expo Video for seamless media playback
- **Mock API**: Local JSON data simulation with realistic response times
- **Safe Area Support**: Proper handling of device-specific UI elements

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MovieApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

4. **Run on device/simulator**
   ```bash
   # Android
   npm run android
   # or
   expo start --android
   
   # iOS
   npm run ios
   # or
   expo start --ios
   
   # Web
   npm run web
   # or
   expo start --web
   ```

## 📁 Project Structure

```
MovieApp/
├── 📱 App.js                 # Main app component with navigation setup
├── 📊 api/                   # Mock API and data services
│   ├── movies.json          # Movie database (3000+ movies)
│   ├── theatre.json         # Theatre listings (Canadian cities)
│   ├── city.json            # City data (Canadian provinces/territories)
│   └── Service.js           # API service functions
├── 🎨 assets/               # Images, icons, and media assets
├── 🧩 components/           # Reusable UI components
│   ├── AreaCom.jsx         # City selector component
│   ├── HomeBar.jsx         # Home screen header
│   ├── LoadingCom.jsx      # Loading indicator
│   ├── MovieItem.jsx       # Movie card component
│   ├── MovieList.jsx       # Movie list container
│   ├── SearchBar.jsx       # Search header
│   ├── SearchCom.jsx       # Search input component
│   └── ...
├── 🏪 redux/               # State management
│   ├── store.js           # Redux store configuration
│   ├── slice.js           # Redux slices
│   └── state.js           # Initial state
└── 📱 views/              # Screen components
    ├── HomeScreen.jsx      # Main dashboard
    ├── MovieDetailScreen.jsx # Movie details
    ├── CitySelectScreen.jsx   # City selection
    ├── SearchScreen.jsx       # Search functionality
    ├── TheatreScreen.jsx      # Theatre listings
    └── ...
```

## 🎬 Key Components

### Navigation Architecture
- **Stack Navigator**: Main navigation structure
- **Material Top Tabs**: For categorized movie browsing
- **Custom Headers**: Branded navigation headers

### Data Management
- **Mock API**: Simulated backend with realistic delays
- **Redux Store**: Centralized state management
- **Local JSON**: Canadian-focused data (cities, theatres)

### UI Components
- **MovieItem**: Reusable movie card with poster and details
- **AreaCom**: City selector with dropdown navigation
- **SearchCom**: Advanced search with filtering
- **LoadingCom**: Consistent loading states

## 🇨🇦 Canadian Content

The app features Canadian-specific content:

### Cities (49 locations)
- **Major Metros**: Toronto, Vancouver, Montreal, Calgary, Ottawa, Edmonton
- **Provincial Capitals**: All 10 provincial capitals included
- **Territorial Capitals**: Yellowknife, Whitehorse, Iqaluit
- **Regional Centers**: Comprehensive coverage across all provinces

### Theatres (12 locations)
- **Cineplex Locations**: Major chain coverage
- **Independent Cinemas**: Local favourites like TIFF Bell Lightbox
- **VIP Experiences**: Premium cinema options
- **Realistic Pricing**: CAD pricing from $12.99 - $28.99

## 🛠 Technology Stack

### Frontend
- **React Native**: 0.79.5
- **Expo**: ~53.0.22
- **React**: 19.0.0

### Navigation
- **React Navigation**: v7.x
- **Native Stack**: Primary navigation
- **Material Top Tabs**: Category browsing

### State Management
- **Redux Toolkit**: @reduxjs/toolkit 2.8.2
- **React Redux**: 9.2.0

### Media & UI
- **Expo Video**: Video playback
- **React Native Safe Area**: Device compatibility
- **Custom Styling**: StyleSheet-based design

## 🎨 UI/UX Features

### Design Principles
- **Clean Interface**: Minimalist design focusing on content
- **Intuitive Navigation**: Clear navigation patterns
- **Responsive Layout**: Adapts to different screen sizes
- **Visual Hierarchy**: Clear information architecture

### Interactive Elements
- **Pressable Components**: Consistent touch feedback
- **Loading States**: User feedback during data loading
- **Search Integration**: Quick access to search functionality
- **Video Controls**: Native video playbook controls

## 🔧 Development

### Available Scripts
- `npm start`: Start Expo development server
- `npm run android`: Run on Android device/emulator
- `npm run ios`: Run on iOS device/simulator
- `npm run web`: Run in web browser

### Code Organization
- **Component-based**: Modular, reusable components
- **Screen Separation**: Clear separation of concerns
- **Service Layer**: Abstracted API calls
- **Asset Management**: Organized media assets

## 📱 Screenshots & Demo

> *Add screenshots of key screens here*

### Key Screens:
1. **Home Screen**: Movie recommendations and navigation
2. **Movie Details**: Comprehensive movie information
3. **Theatre Finder**: Canadian cinema locations
4. **City Selection**: Alphabetical city browser
5. **Search Results**: Movie discovery interface



## 🙏 Acknowledgments

- **React Native Community**: Excellent documentation and community support
- **Expo**: Simplified development and deployment platform

## 🐛 Known Issues

- Missing Actual Data From Backend
- Missing Adding history functionality

## 🚀 Future Enhancements

- [ ] Real-time movie showtimes integration
- [ ] User authentication and preferences
- [ ] Ticket booking functionality
- [ ] Push notifications for movie releases
- [ ] Social features (reviews, ratings)
- [ ] Offline mode support
- [ ] Performance optimizations

---

**Built with ❤️ using React Native and Expo**

For support or questions, please open an issue in the repository.

