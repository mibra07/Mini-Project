// Login Page (MUI)
// pages/Login.jsx

// pages/Login.jsx
import { Button, TextField, Box } from '@mui/material';
import { api } from '../services/api';

export default function Login() {
  const login = async () => {
    const res = await api.post('/auth/login', {
      email: 'test@test.com',
      password: '123456',
    });
    localStorage.setItem('token', res.data.token);
  };

  return (
    <Box sx={{ p: 4 }}>
      <TextField label="Email" fullWidth />
      <TextField label="Password" type="password" fullWidth sx={{ mt: 2 }} />
      <Button variant="contained" onClick={login} sx={{ mt: 2 }}>
        Login
      </Button>
    </Box>
  );
}
