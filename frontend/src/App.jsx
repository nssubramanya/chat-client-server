import { useEffect, useState } from 'react'
import { Alert, Box, Card, CardContent, CircularProgress, Typography } from '@mui/material'

// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'

function App() {
  const [status, setStatus] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/health')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP $(response.status)`)
        return response.json()
    })
    .then((data) => setStatus(data.status))
    .catch((err) => setError(err.message))
  }, [])
  
  return (
    <Box sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p:2}}>
      <Card variant="outlined" sx={{ width: '100%', maxWidth: 420 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            AI Chat
          </Typography>
          {!status && !error && <CircularProgress size={24} />}
          {status && <Alert severety="success">Backend says: {status}</Alert>}
          {error && <Alert severity="error">Cannot reach the backend: {error} </Alert>}
        </CardContent>
      </Card>
    </Box>

  )

  
}

export default App
