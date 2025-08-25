# Installation
```
rm -rf node_modules package-lock.json
npm install
npm i @capacitor/core
npm i -D @capacitor/cli
npx cap init "OpenCV Test App" com.test.opencv --web-dir=dist
npm run build
npm install @capacitor/ios
npx cap add ios
npm run build
npx cap sync
```

```
brew install cocoapods
cd ios/App
pod install
cd ../..

npx cap sync
npx cap open ios
```

Compile and run on a simulator
