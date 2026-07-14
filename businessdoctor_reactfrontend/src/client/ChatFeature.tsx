import { useEffect, useState } from "react";
import {
  Chat,
  Channel,
  ChannelHeader,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";
import { StreamChat } from "stream-chat";
import { EmojiPicker } from "stream-chat-react/emojis";
import {API_MAIN_URL} from '../lib/api_base_url'
import { init, SearchIndex } from "emoji-mart";
import data from '@emoji-mart/data';
import { useUserStore } from "@/store/useUserStore";
import { useUser } from "@clerk/clerk-react";
import { STREAM_API_KEY } from "../lib/keys_strings";


const apiKey = STREAM_API_KEY
const ChatFeature = () => {
  const [client, setClient] = useState<StreamChat | null>(null);
  const { userData, fetchUser } = useUserStore();
  const { user } = useUser();
  console.log(userData?.coachId);

  useEffect(() => {
    if (!user?.id) return;
    fetchUser(user?.id);

    let chatClient: StreamChat | null = null;
    async function init() {
      const res = await fetch(
        `${API_MAIN_URL}/userchat/get-token?userId=${user?.id}`
      );
      const { token } = await res.json();
      console.log(token);
      chatClient = StreamChat.getInstance(apiKey);
      await chatClient.connectUser(
        { id: user?.id ?? "", name: user?.fullName ?? undefined, image:user?.imageUrl },
        token
      );

      setClient(chatClient);
    }

    init();
    return () => {
      if (chatClient) {
        chatClient.disconnectUser(); // no await
      }
    };
  }, []);
  init({ data });
  if (!client) return <div>Loading chat...</div>;

  const channel = client.channel("messaging", {
    members: [userData?.coachId ?? "", user?.id ?? ""],
  });

  return (
    <div className="mt-15 h-[calc(100vh-130px)] ">
      <Chat client={client} theme="messaging dark">
        <Channel
          channel={channel}
          EmojiPicker={EmojiPicker}
          emojiSearchIndex={SearchIndex}
        >
          <Window>
            <ChannelHeader />
            <MessageList />
            <MessageInput />
          </Window>
          <Thread />
        </Channel>
      </Chat>
    </div>
  );
};

export default ChatFeature;
