import ChatHeader from "../components/ChatHeader";
import MessageInput from "../components/MessageInput";
import MessageList from "../components/MessageList";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col border-x border-slate-800">
      <ChatHeader />
      <MessageList />
      <MessageInput />
    </main>
  );
}
