import { JaaSMeeting } from '@jitsi/react-sdk';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import JaasSpinner from './JaasSpinner';

export default function ActiveJaasMeeting({
  appId,
  roomName,
  displayName,
  useStaging,
  onLeave,
  getIFrameRef,
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        minHeight: 0,
        bgcolor: 'background.default',
      }}
    >
      <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar variant="dense" sx={{ gap: 2 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ flexGrow: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
          >
            Room: {roomName}
          </Typography>
          <Button color="inherit" size="small" onClick={onLeave}>
            End for me
          </Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <JaaSMeeting
          appId={appId}
          roomName={roomName}
          useStaging={useStaging}
          userInfo={{ displayName: displayName.trim() || undefined }}
          spinner={JaasSpinner}
          configOverwrite={{
            prejoinPageEnabled: true,
            startWithAudioMuted: false,
            startWithVideoMuted: false,
          }}
          interfaceConfigOverwrite={{
            MOBILE_APP_PROMO: false,
          }}
          getIFrameRef={getIFrameRef}
          onReadyToClose={onLeave}
        />
      </Box>
    </Box>
  );
}
