const connectionStatus = document.querySelector('#connection-status');
const serverTime = document.querySelector('#server-time');
const serverData = document.querySelector('#server-data');
const serverError = document.querySelector('#server-error');
const refreshButton = document.querySelector('#refresh-button');

async function loadServerInformation() {
  if (window.location.hostname.endsWith('.github.io')) {
    connectionStatus.textContent = 'Local Node.js server required.';
    serverTime.textContent = 'Not available on GitHub Pages.';
    serverData.textContent = 'Not available on GitHub Pages.';
    serverError.textContent = 'GitHub Pages hosts static files only. To view live server information, start the Node.js server locally with npm start in Week 14_2/personal-page and open http://localhost:3001/.';
    serverError.hidden = false;
    return;
  }

  connectionStatus.textContent = 'Connecting to the Node.js server...';
  serverTime.textContent = 'Loading...';
  serverData.textContent = 'Loading...';
  serverError.hidden = true;
  refreshButton.disabled = true;

  try {
    const timeResponse = await fetch('/time');
    if (!timeResponse.ok) throw new Error(`Time request failed: ${timeResponse.status}`);
    const timeData = await timeResponse.json();

    const dataResponse = await fetch('/data');
    if (!dataResponse.ok) throw new Error(`Data request failed: ${dataResponse.status}`);
    const portfolioData = await dataResponse.json();

    serverTime.textContent = new Date(timeData.currentTime).toLocaleString();
    serverData.textContent = JSON.stringify(portfolioData, null, 2);
    connectionStatus.textContent = 'Connected to the Node.js server.';
  } catch (error) {
    connectionStatus.textContent = 'The Node.js server is unavailable.';
    serverTime.textContent = 'Could not retrieve server time.';
    serverData.textContent = 'Could not retrieve server data.';
    serverError.textContent = `${error.message} GitHub Pages cannot run the Node.js backend. For the live demo, start the server locally with npm start in Week 14_2/personal-page and open http://localhost:3001/.`;
    serverError.hidden = false;
  } finally {
    refreshButton.disabled = false;
  }
}

refreshButton.addEventListener('click', loadServerInformation);
loadServerInformation();
