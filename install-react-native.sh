#!/bin/bash

# React Native Campus Map Installation Script

echo "🚀 Installing React Native dependencies..."

# Core React Native dependencies
npm install react-native@0.73.0
npm install @react-native-mapbox-gl/maps@10.1.45
npm install react-native-geolocation-service@5.3.1
npm install react-native-vector-icons@10.3.0

# Navigation
npm install @react-navigation/native@6.1.9
npm install @react-navigation/stack@6.3.20
npm install react-native-screens@3.27.0
npm install react-native-safe-area-context@4.8.2

# Additional utilities
npm install react-native-dotenv@3.4.9

echo "📱 Dependencies installed!"
echo ""
echo "🔧 Next steps:"
echo "1. Add your Mapbox token to CampusMapView.tsx"
echo "2. For iOS: cd ios && pod install"
echo "3. For Android: Make sure Android Studio is set up"
echo "4. Run: npx react-native run-ios or npx react-native run-android"
echo ""
echo "📍 Don't forget to:"
echo "- Get your Mapbox token from https://mapbox.com/"
echo "- Replace 'your_mapbox_token_here' in CampusMapView.tsx"
echo "- Enable location permissions in your app settings"