import React, { useState } from "react";
import "./agentai.css"; // Optional for styling/ Install react-icons if not already installed
import send from "../../assets/send.png";
import { Bookmark, Bot, User } from "lucide-react";
import TypingEffect from "./TypingEffect";

const AgentAI = () => {
  const [savedQuestions, setSavedQuestions] = React.useState(() => {
    const saved = localStorage.getItem("savedQuestions");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeTab, setActiveTab] = React.useState("FAQ"); // 'FAQ'
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi there! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const handleSaveQuestion = (question) => {
    if (savedQuestions.includes(question)) return;
    const newSavedQuestions = [...savedQuestions, question];
    setSavedQuestions(newSavedQuestions);
    localStorage.setItem("savedQuestions", JSON.stringify(newSavedQuestions));
  };
  const faqs = [
    { question: "Why has my daily biogas production dropped?" },
    { question: "What's the ideal temperature for my digester?" },
    { question: "Can I add food waste to my digester?" },
  ];

  const handleRemoveSaved = (questionToRemove) => {
    const newSavedQuestions = savedQuestions.filter(
      (q) => q !== questionToRemove
    );
    setSavedQuestions(newSavedQuestions);
    localStorage.setItem("savedQuestions", JSON.stringify(newSavedQuestions));
  };

  const handleSendSavedMessage = async (message) => {
    const userMessage = { sender: "user", text: message };
    setMessages((prev) => [
      ...prev,
      userMessage,
      { sender: "bot", text: "Processing request...", isProcessing: true },
    ]);

    // Add delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const botMessage = { sender: "bot", text: generateBotResponse(message) };
    setMessages((prev) => [...prev.slice(0, -1), botMessage]);
    setInput("");
  };
  //emergency question: How do I know if my digester is healthy?
  // { question: "What are signs that my digester needs maintenance?" },
  const RightPanel = () => (
    <div className="right-panel">
      <div className="listconatainer">
        <div className="tabs">
          <button
            className={activeTab === "FAQ" ? "active" : ""}
            onClick={() => setActiveTab("FAQ")}
          >
            FAQ
          </button>
          <button
            className={activeTab === "Saved" ? "active" : ""}
            onClick={() => setActiveTab("Saved")}
          >
            Saved
          </button>
        </div>

        <div className="tab-content border-x-2 border-[#152c10]">
          {activeTab === "FAQ" && (
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item cursor-pointer bg-green-900 hover:bg-green-800 border-y border-[#152c10]"
                  onClick={() => handleSendSavedMessage(faq.question)}
                >
                  <p>{faq.question}</p>
                  {/* <button onClick={() => handleSaveQuestion(faq.question)}>
                    send
                  </button> */}
                </div>
              ))}
            </div>
          )}
          {activeTab === "Saved" && (
            <div className="saved-list p-5">
              {savedQuestions.length > 0 ? (
                savedQuestions.map((question, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center mb-2"
                  >
                    <p
                      className="cursor-pointer"
                      onClick={() => handleSendSavedMessage(question)}
                    >
                      {question}
                    </p>
                    <button
                      onClick={() => handleRemoveSaved(question)}
                      className="text-red-500 hover:text-red-700 ml-2"
                    >
                      ×
                    </button>
                  </div>
                ))
              ) : (
                <p>No saved questions yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
  const generateBotResponse = (userInput) => {
    const lowerInput = userInput.trim().toLowerCase(); // Normalize input

    if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
      return "Hello! How can I assist you with biodigester maintenance?";
    }
    if (lowerInput.includes("why has my daily biogas production dropped")) {
      return "A sudden drop in biogas production is usually caused by one of three things: changes in feeding schedule, temperature fluctuations, or pH imbalance. Check these parameters first and ensure you're maintaining consistent feeding times.";
    }
    if (lowerInput.includes("what's the ideal temperature for my digester")) {
      return "The ideal temperature range for most digesters is between 35-40°C. Operating outside this range can significantly reduce biogas production.";
    }
    if (lowerInput.includes("can i add food waste to my digester")) {
      return "Yes, food waste can be added to most digesters, but start slowly - begin with small amounts (10% of total feed) and gradually increase while monitoring performance.";
    }
    if (
      lowerInput.includes("what are signs that my digester needs maintenance")
    ) {
      return "Watch for decreased gas production, unusual odors, significant changes in gas quality, or difficulty maintaining temperature. These are common signs that maintenance is needed.";
    }
    if (lowerInput.includes("how do i know if my digester is healthy")) {
      return "A healthy digester has stable gas production, consistent pH levels, and no unusual odors. Regular biogas production and stable temperature are good indicators of digester health.";
    }
    if (lowerInput.includes("cleaning")) {
      return "To clean your biodigester, ensure you safely remove sludge and check for blockages in the pipes. Always wear protective equipment!";
    }
    if (lowerInput.includes("temperature")) {
      return "Maintaining a temperature between 20-40°C is ideal for optimal biodigester performance. Consider insulating the system if temperatures drop.";
    }
    if (lowerInput.includes("feeding")) {
      return "Feed the biodigester with a balanced mix of organic waste. Avoid overloading it or adding inorganic materials.";
    }
    if (lowerInput.includes("smell")) {
      return "A strong smell might indicate an imbalance in the system. Check for proper sealing and ensure you're not overfeeding the system.";
    }
    if (lowerInput.includes("gas production")) {
      return "Low gas production can be due to low temperatures, overfeeding, or insufficient organic material. Check these factors and adjust accordingly.";
    }
    if (lowerInput.includes("maintenance")) {
      return "Regular maintenance includes checking for leaks, removing excess sludge, and monitoring gas and slurry output.";
    }
    if (lowerInput.includes("help")) {
      return "Sure! Ask me anything about biodigester maintenance.";
    }

    // Default response for unknown inputs
    return "I'm not sure I understand. Can you provide more details about your biodigester maintenance question?";
  };

  // const handleSendMessage = async () => {
  //   if (input.trim() === "") return;

  //   const newMessages = [...messages, { sender: "user", text: input }];
  //   setMessages(newMessages);

  //   try {
  //     const response = await fetch("http://localhost:8000/chat", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ message: input }),
  //     });

  //     const data = await response.json();
  //     setMessages([...newMessages, { sender: "bot", text: data.response }]);
  //   } catch (error) {
  //     setMessages([
  //       ...newMessages,
  //       { sender: "bot", text: "Sorry, something went wrong." },
  //     ]);
  //   }

  //   setInput("");
  // };
  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [
      ...prev,
      userMessage,
      { sender: "bot", text: "Processing request...", isProcessing: true },
    ]);

    // Add delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const botMessage = { sender: "bot", text: generateBotResponse(input) };
    setMessages((prev) => [...prev.slice(0, -1), botMessage]);
    setInput("");
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot">
        <div className="chatbot-messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chatbot-message ${
                msg.sender === "bot" ? "bot" : "user"
              }`}
            >
              <div className="chatbot-icon">
                {msg.sender === "bot" ? <Bot size={24} /> : <User size={24} />}
              </div>
              <div className="chatbot-text">
                {msg.sender === "bot" && !msg.isProcessing ? (
                  <TypingEffect text={msg.text} />
                ) : (
                  msg.text
                )}
                {msg.isProcessing && (
                  <span className="text-gray-400 animate-pulse"> ...</span>
                )}
              </div>
              <button
                className="bg-[#14623ee8] p-2 rounded-lg ml-2"
                title="Save this message"
                onClick={() => handleSaveQuestion(msg.text)}
              >
                <Bookmark stroke="white" />
              </button>
            </div>
          ))}
        </div>
        <div className="chatbot-input">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <button onClick={handleSendMessage}>
            <img src={send} />
          </button>
        </div>
      </div>
      <RightPanel />
    </div>
  );
};

export default AgentAI;
