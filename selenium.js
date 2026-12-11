// Import the necessary Selenium WebDriver libraries
const webdriver = require('selenium-webdriver');
const By = webdriver.By;

// Set up the Selenium WebDriver for Chrome
const { Builder, Capabilities } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

// Create a Chrome options instance
const options = new chrome.Options();
options.addArguments('--disable-extensions');
options.addArguments('--disable-web-security');
options.addArguments('--no-proxy-server');
options.addArguments('--start-maximized');

// Create a WebDriver instance with Chrome as the browser
const driver = new Builder()
  .withCapabilities(Capabilities.chrome())
  .setChromeOptions(options)
  .build();

// Navigate to the web page
driver.get("C:/Documents/1 html/HIMA HTML/HIMA HTML/login/login/indexpage/login.html"); // Replace with the file path of your HTML file

// Find the input fields and login button
const usernameInput = driver.findElement(By.id('username'));
const passwordInput = driver.findElement(By.id('password'));
const loginButton = driver.findElement(By.id('button'));

// Enter username and password
usernameInput.sendKeys('admin');
passwordInput.sendKeys('admin123');

// Click the login button
loginButton.click();

// Wait for page to load and check for login success
driver.wait(() => {
  return driver.findElement(By.id('IncorrectPassword')).getText()
    .then(text => {
      return text === 'Success'; // Assuming the text 'Success' indicates successful login
    });
}, 5000) // Wait for up to 5 seconds for login success
.then(() => {
  console.log('Login successful');
})
.catch(error => {
  console.error(`Login failed: ${error}`);
})
.finally(() => {
  // Close the WebDriver
  driver.quit();
});
