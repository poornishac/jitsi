import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

export default function MeetingLobby({
  roomInput,
  onRoomInputChange,
  roomName,
  displayName,
  onDisplayNameChange,
  hasAppId,
  useStaging,
  canJoin,
  onSubmit,
}) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 3,
        px: 2,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'radial-gradient(120% 80% at 50% 0%, #1a3d52 0%, #0d1117 55%, #050608 100%)'
            : 'linear-gradient(160deg, #e3f2fd 0%, #fafafa 45%, #eceff1 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack spacing={2}>
            <Typography variant="h5" component="h1" fontWeight={600}>
              Video meetings
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Powered by{' '}
              <Link href="https://jaas.8x8.vc/" target="_blank" rel="noreferrer">
                Jitsi as a Service (JaaS)
              </Link>{' '}
              via <code>JaaSMeeting</code> from <code>@jitsi/react-sdk</code>.
            </Typography>

            <Box component="form" onSubmit={onSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Room name"
                  value={roomInput}
                  onChange={(e) => onRoomInputChange(e.target.value)}
                  placeholder="e.g. weekly-design-sync"
                  autoComplete="off"
                  required
                  fullWidth
                  helperText={
                    roomInput.trim()
                      ? `Joins as: ${roomName || '(add letters or numbers)'}`
                      : undefined
                  }
                />
                <TextField
                  label="Your name (optional)"
                  value={displayName}
                  onChange={(e) => onDisplayNameChange(e.target.value)}
                  placeholder="Alex"
                  autoComplete="name"
                  fullWidth
                />
                {!hasAppId && (
                  <Stack spacing={1}>
                    <Alert severity="error">
                      We can’t connect to meetings right now. Please try again in a little while. If this keeps happening,
                      contact whoever shared this page with you.
                    </Alert>
                    {process.env.NODE_ENV === 'development' && (
                      <Alert severity="warning" variant="outlined">
                        <strong>Local dev:</strong> the app ID is read from <code>REACT_APP_JAAS_APP_ID</code> in{' '}
                        <code>.env</code>. After you edit <code>.env</code>, stop and run <code>npm start</code> again.
                        If the name is wrong (for example <code>JAAS_APP_ID</code> without the <code>REACT_APP_</code>{' '}
                        prefix), Create React App will not see it.
                      </Alert>
                    )}
                  </Stack>
                )}
                {useStaging && <Alert severity="info">You’re on a preview version of the meeting service.</Alert>}
                <Button type="submit" variant="contained" size="large" disabled={!canJoin}>
                  Join meeting
                </Button>
              </Stack>
            </Box>

            <Typography variant="caption" color="text.secondary" display="block" sx={{ lineHeight: 1.6 }}>
              Pick a room name and share it with people you want in the call. Anyone who enters the same name joins
              the same room. For production, use unguessable room IDs, a lobby, or JWTs so strangers cannot join by
              guessing names.
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
