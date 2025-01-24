"use client";

import {
  LiveKitRoom,
  RoomAudioRenderer,
  StartAudio,
  VideoConference,
  GridLayout,
  ParticipantTile,
  ControlBar,
  useTracks,
  useRoomContext,
} from "@livekit/components-react";
import { Track } from 'livekit-client';

import { ConfigurationForm } from "@/components/configuration-form";
import { Chat } from "@/components/chat";
import { useConnection } from "@/hooks/use-connection";
import { AgentProvider } from "@/hooks/use-agent";

function RoomContent() {
  const room = useRoomContext();
  const screenShareTracks = useTracks([
    Track.Source.ScreenShare,
    Track.Source.ScreenShareAudio,
  ]);

  return (
    <AgentProvider>
      <div className="flex flex-col h-full">
        <div className="hidden lg:block h-full overflow-y-auto relative pr-4">
          <ConfigurationForm />
        </div>
        <div className="w-full flex flex-col h-full mx-auto rounded-2xl bg-neutral-800">
          <Chat />
          {screenShareTracks.length > 0 && (
            <div className="relative w-full h-48">
              <GridLayout tracks={screenShareTracks}>
                <ParticipantTile />
              </GridLayout>
            </div>
          )}
        </div>
        <RoomAudioRenderer />
        <StartAudio label="Click to allow audio playback" />
      </div>
    </AgentProvider>
  );
}

export function RoomComponent() {
  const { shouldConnect, wsUrl, token } = useConnection();

  return (
    <LiveKitRoom
      serverUrl={wsUrl}
      token={token}
      connect={shouldConnect}
      audio={true}
      options={{
        publishDefaults: {
          stopMicTrackOnMute: true,
        },
        adaptiveStream: true,
        dynacast: true,
      }}
    >
      <RoomContent />
    </LiveKitRoom>
  );
}
