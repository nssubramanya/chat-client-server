import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        primary: { main: '#1565c0 '}, // Material Blue 800
        secondary: { main: '#7b1fa2' }, // Material Purple 700
        background: { default: '#f5f7fa' },
    },
    typography: {
        fontFamily: 'Roboto, "Helvetia Neue", Arial, sans-serif',
    },
    shape: { borderRadius: 10 },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: { 
                root: { textTransform: 'none', fontWeight: 500}
            },
        },
    },
})

export default theme