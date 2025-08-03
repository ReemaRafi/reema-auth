import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:3500/api/auth',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default instance;
