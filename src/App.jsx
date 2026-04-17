import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import JaasVideoMeeting from './components/JaasVideoMeeting';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#2ea043' },
    background: { default: '#0d1117', paper: '#161b22' },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <JaasVideoMeeting />
    </ThemeProvider>
  );
}
