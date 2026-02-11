import { Platform } from 'react-native';

// API konfigurace
// Pro Expo tunnel: spusť 'ngrok http 3000' a vlož URL sem
// URL najdeš na: http://localhost:4040 (ngrok web interface)
// Nebo v terminálu, kde běží ngrok
const NGROK_URL = 'https://ready-vans-add.loca.lt'; // Localtunnel URL pro backend

const getDevelopmentUrl = () => {
  // Pokud je nastaven ngrok URL, použij ho (pro tunnel)
  if (NGROK_URL && NGROK_URL.trim() !== '') {
    return NGROK_URL;
  }
  
  // Jinak použij lokální IP (pro stejnou síť)
  // IP adresa se automaticky detekuje podle prostředí
  // Pro cowork kancelář: 10.3.50.192
  // Pro domov: 192.168.1.132
  const COMPUTER_IP = '10.3.50.192'; // Aktuální IP v cowork kanceláři
  return `http://${COMPUTER_IP}:3000`;
};

const API_BASE_URL = __DEV__
  ? getDevelopmentUrl()
  : 'https://api.sporty.app'; // Production

export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000,
};

// Helper pro vytvoření URL
export const apiUrl = (path: string): string => {
  return `${API_CONFIG.baseURL}${path}`;
};


