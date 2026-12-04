// Only these two status hints may cross into the app. Payment is verified server-side.
const outcome = new URLSearchParams(window.location.search).get('checkout');
if (outcome === 'success' || outcome === 'cancelled') {
  document.getElementById('open-app').href = 'hearth://account?checkout=' + outcome;
}
