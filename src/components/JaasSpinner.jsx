import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

export default function JaasSpinner() {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        minHeight: 192,
        color: 'text.secondary',
      }}
    >
      <CircularProgress />
      <Typography variant="body2">Loading meeting…</Typography>
    </Box>
  );
}
