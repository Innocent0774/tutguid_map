# React Native Campus Map Setup

## Dependencies to Install

```bash
# Core React Native dependencies
npm install react-native
npm install @react-native-mapbox-gl/maps
npm install react-native-geolocation-service
npm install react-native-vector-icons
npm install @react-navigation/native
npm install @react-navigation/stack
npm install react-native-screens
npm install react-native-safe-area-context

# Additional UI components
npm install react-native-paper
npm install react-native-elements
```

## Platform Setup

### iOS Setup
1. Add to `ios/Podfile`:
```ruby
pod 'RNVectorIcons', :path => '../node_modules/react-native-vector-icons'
```

2. Run: `cd ios && pod install`

### Android Setup
1. Add to `android/app/build.gradle`:
```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

2. Add permissions to `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```

## Mapbox Token Setup
Create a `.env` file in your project root:
```
MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```