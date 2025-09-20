document.getElementById('clickMe').addEventListener('click', () => {
  alert('Button clicked!');
});

document.addEventListener('DOMContentLoaded', () => {
  // Crypto dropdown functionality
  const dropdown = document.getElementById('cryptoDropdown');
  const priceDiv = document.getElementById('cryptoPrice');
  if (dropdown && priceDiv) {
    fetch('https://api.example.com/crypto-prices')
      .then(response => response.json())
      .then(data => {
        // Updated: data is an array of objects with 'name' and 'current_price'
        data.forEach(crypto => {
          const option = document.createElement('option');
          option.value = crypto.name;
          option.textContent = crypto.name;
          dropdown.appendChild(option);
        });
        dropdown.addEventListener('change', () => {
          const selected = dropdown.value;
          const foundCrypto = data.find(item => item.name === selected);
          if (foundCrypto) {
            priceDiv.textContent = `${foundCrypto.name}: $${foundCrypto.current_price}`;
          }
        });
      })
      .catch(error => {
        priceDiv.textContent = 'Failed to load crypto prices.';
        console.error(error);
      });
  }
});
