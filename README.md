# Intention
One of the common use cases when building and later maintaining a test automation framework is the use of different environment to execute tests on. As with almost everything, there are different ways to handle this. In this project, I use Playwright's projects approach baked into the configuration provided out of the box.

## Setup
The project is built on Nodejs and written in Typescript. Once you clone this project or update playwright itself after you've cloned, you can run `npx playwright install` to get the latest supported browsers. Then you can either run playwright tests using `npx playwright test` or utilising the different scripts to run tests found in the `package.json` file. 

## Projects
In order to demonstrate the tests ability to work on different environments of choice, free web api projects namely reqres, freejsonplaceholderapi, and dummyjson are used to make api calls using playwright's request test fixture. The tests log the page url to the console to demonstrate the environments. Each project is named to reflect an isolated environments such as test and contains its browser, api authorization header etc. The use of native projects allows for a lgiht weigth solution without the need to import and maintain 3rd party libraries such as dotenv which do offer greater capabilities on the plus side. 