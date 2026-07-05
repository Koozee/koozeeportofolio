import React, { useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import axios from "axios";
import Markdown from "react-markdown";

export default function Chatbot() {
  const [isChatboxOpen, setIsChatboxOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I assist you today?🤖" },
  ]);

  const quickQuestions = [
    "Tentang Niko Achmad",
    "Pengalaman yang dimiliki",
    "Kemampuan yang dimiliki"
  ];

  const toggleChatbox = () => {
    setIsChatboxOpen(!isChatboxOpen);
  };

  const handleQuickQuestion = async (question) => {
    // Tambahkan pesan pengguna ke state
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: "user", text: question },
    ]);

    try {
      const response = await axios.post(import.meta.env.VITE_API_CHATBOT, {
        messages: [{ role: "user", content: question }],
      });
      
      // Hapus awalan "data: " dari respons (jika ada)
      const jsonString = response.data.replace("data: ", "");
      
      const data = JSON.parse(jsonString);
      
      const botResponse = data.text;
      
      // Tambahkan respons bot ke state
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "bot", text: botResponse },
      ]);
    } catch (error) {
      console.error("Error:", error);
      
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: "bot",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    }
  };

  const handleSendMessage = async () => {
    if (userInput.trim() === "") return;

    // Tambahkan pesan pengguna ke state
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: "user", text: userInput },
    ]);
    setUserInput(""); // Reset input
    try {
      const response = await axios.post(import.meta.env.VITE_API_CHATBOT, {
        messages: [{ role: "user", content: userInput }],
      });
      
      // Hapus awalan "data: " dari respons (jika ada)
      const jsonString = response.data.replace("data: ", "");
      
      const data = JSON.parse(jsonString);
      
      const botResponse = data.text;
      
      // Tambahkan respons bot ke state
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "bot", text: botResponse },
      ]);
    } catch (error) {
      console.error("Error:", error);
      
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: "bot",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <aside>
      {/* Tombol Buka Chat — Neo style */}
      {!isChatboxOpen && (
        <div className="fixed bottom-0 right-0 mb-4 mr-4">
          <button
            onClick={toggleChatbox}
            className="z-20 fixed bottom-0 right-0
                    mr-3 mb-5 lg:mr-5 lg:mb-5 xl:mr-10 xl:mb-10
                    border-4 border-black dark:border-white
                    bg-[#FFDE4D] dark:bg-slate-800
                    shadow-neo-lg
                    transition-all duration-150
                    hover:-translate-x-1 hover:-translate-y-1 hover:shadow-neo-xl
                    active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            <div className="p-3">
              <DotLottieReact
                src="https://lottie.host/0c18e573-f2a3-4735-9134-df0cd179bab6/HGWa9cMop3.lottie"
                loop
                autoplay
                className="w-12 h-12"
              />
            </div>
          </button>
        </div>
      )}

      {/* Container Chat — Neobrutalism */}
      {isChatboxOpen && (
        <div className="fixed bottom-4 right-4 w-[90vw] sm:w-[350px] md:w-[400px] z-50">
          <div className="border-4 border-black dark:border-white
                          bg-white dark:bg-slate-800
                          shadow-neo-xl">
            
            {/* Header Chat */}
            <div className="px-4 py-3 border-b-4 border-black dark:border-white
                            bg-[#A855F7] text-white
                            flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="border-2 border-white bg-[#22C55E] w-3 h-3"></span>
                <p className="text-base font-black font-mono tracking-wider">Koozee Guardian</p>
              </div>
              <button
                onClick={toggleChatbox}
                className="border-2 border-white bg-[#FF6B6B]
                           w-8 h-8 flex items-center justify-center
                           shadow-neo-sm
                           transition-all duration-150
                           hover:-translate-y-0.5 hover:shadow-neo
                           active:translate-y-0 active:shadow-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    strokeLinecap="square"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Chat messages */}
            <div className="p-3 h-[45vh] sm:h-[50vh] md:h-[55vh] overflow-y-auto scroll-smooth
                            bg-[#FFDE4D]/10 dark:bg-slate-900/50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`mb-3 flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <Markdown
                    className={`border-2 border-black dark:border-white
                      shadow-neo-sm
                      ${message.sender === "user"
                        ? "bg-[#A855F7] text-white"
                        : "bg-white dark:bg-slate-700 text-black dark:text-white"
                    } py-2 px-4 max-w-[80%] text-sm font-mono`}
                  >
                    {message.text}
                  </Markdown>
                </div>
              ))}
            </div>

            {/* Quick Questions */}
            <div className="px-3 py-3 border-t-2 border-black dark:border-white
                            bg-white dark:bg-slate-800">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="px-3 py-1.5 text-xs font-mono font-bold
                               border-2 border-black dark:border-white
                               bg-[#22C55E] text-black
                               shadow-neo-sm
                               transition-all duration-150
                               hover:-translate-y-0.5 hover:shadow-neo
                               active:translate-y-0 active:shadow-none
                               whitespace-nowrap"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input dan Tombol Kirim */}
            <div className="p-3 border-t-2 border-black dark:border-white
                            bg-white dark:bg-slate-800
                            flex gap-2">
              <input
                type="text"
                placeholder="Ketik pesan Anda..."
                className="neo-input flex-1 text-sm font-mono
                           text-black dark:text-white
                           dark:bg-slate-700 dark:border-white"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleSendMessage}
                className="border-2 border-black dark:border-white
                           bg-[#FF6B6B] text-black
                           px-4 py-2 shadow-neo-sm
                           font-bold font-mono
                           transition-all duration-150
                           hover:-translate-y-0.5 hover:shadow-neo
                           active:translate-y-0 active:shadow-none
                           flex items-center gap-2"
              >
                <span className="hidden sm:inline text-sm">Kirim</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
