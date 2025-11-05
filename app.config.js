import 'dotenv/config'

export default {
  "expo": {
    "name": "AppVuelos",
    "slug": "AppVuelos",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "appvuelos",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "edgeToEdgeEnabled": true,
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "output": "static",
      "favicon": "./assets/images/favicon.png"

    },

    "extra": {
      apiKey: "AIzaSyB7wLXiZTs8MhC0TSzhDZ9MN8_-RtrTSok",
      authDomain: "appvuelos-792c1.firebaseapp.com",
      projectId: "appvuelos-792c1",
      storageBucket: "appvuelos-792c1.appspot.com",
      messagingSenderId: "395510481715",
      appId: "1:395510481715:web:909df40b0c118ddb1ef446"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#ffffff",
          "dark": {
            "backgroundColor": "#000000"
          }
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
