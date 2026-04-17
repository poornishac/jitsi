import { useCallback, useMemo, useState } from 'react';
import ActiveJaasMeeting from './ActiveJaasMeeting';
import MeetingLobby from './MeetingLobby';
import { slugifyRoomName } from '../utils/slugifyRoomName';

export default function JaasVideoMeeting() {
  const useStaging = process.env.REACT_APP_JAAS_USE_STAGING === 'true';

  const [inMeeting, setInMeeting] = useState(false);
  const [roomInput, setRoomInput] = useState('');
  const [displayName, setDisplayName] = useState('');

  const roomName = useMemo(() => slugifyRoomName(roomInput), [roomInput]);
  const appId = (process.env.REACT_APP_JAAS_APP_ID || '').trim();
  const hasAppId = Boolean(appId);
  const canJoin = Boolean(roomName && appId);

  const handleJoin = useCallback(
    (e) => {
      e.preventDefault();
      if (!canJoin) return;
      setInMeeting(true);
    },
    [canJoin]
  );

  const handleLeave = useCallback(() => {
    setInMeeting(false);
  }, []);

  const getIFrameRef = useCallback((iframeParent) => {
    iframeParent.style.height = '100%';
    iframeParent.style.width = '100%';
    iframeParent.style.minHeight = '0';
  }, []);

  if (inMeeting) {
    return (
      <ActiveJaasMeeting
        appId={appId}
        roomName={roomName}
        displayName={displayName}
        useStaging={useStaging}
        onLeave={handleLeave}
        getIFrameRef={getIFrameRef}
      />
    );
  }

  return (
    <MeetingLobby
      roomInput={roomInput}
      onRoomInputChange={setRoomInput}
      roomName={roomName}
      displayName={displayName}
      onDisplayNameChange={setDisplayName}
      hasAppId={hasAppId}
      useStaging={useStaging}
      canJoin={canJoin}
      onSubmit={handleJoin}
    />
  );
}
