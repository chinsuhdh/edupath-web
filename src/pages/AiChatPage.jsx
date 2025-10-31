// src/pages/AiChatPage.jsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Avatar,
  Button,
  Card,
  Input,
  List,
  Space,
  Tag,
  Empty,
  Typography,
  message as antdMessage,
  Spin,
} from "antd";
import {
  RobotOutlined,
  ThunderboltOutlined,
  SendOutlined,
  DeleteOutlined,
  UserOutlined,
  BulbOutlined,
} from "@ant-design/icons";
// import { useApp } from '../context/useApp.jsx'; // Use this if you separated the hook
import { useApp } from "../context/AppContext.jsx";
import { askChatGPT } from "../services/openaiService.js";

const { Title, Paragraph, Text } = Typography;

const quickPrompts = [
  "Gợi ý ngành phù hợp với điểm mạnh của em?",
  "Điểm chuẩn ngành Khoa học Máy tính?",
  "Làm sao để cân bằng học tập và ngoại khóa?",
];

const assistantIntro = {
  name: "AI Coach EduPath",
  avatar: "https://api.dicebear.com/9.x/bottts/svg?seed=EduPathAI&backgroundColor=76e0c2,c0aede,d1d4f9",
  message:
    "Xin chào 👋 Mình là AI Coach của EduPath! Mình có thể giúp bạn chọn ngành học, khám phá điểm mạnh và định hướng tương lai. Hãy hỏi bất cứ điều gì nhé!",
};

const AiChatPage = () => {
  const { currentUser } = useApp();
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: assistantIntro.message,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Slight delay can help ensure rendering is complete before scrolling
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages, loading]);

  const displayMessages = useMemo(
    () =>
      messages.map((item) => ({
        ...item,
        timeLabel: new Date(item.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      })),
    [messages]
  );

  const pushMessage = (role, text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `${role}-${Date.now()}`,
        role,
        text,
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        text: assistantIntro.message,
        timestamp: new Date().toISOString(),
      },
    ]);
    antdMessage.success("Đã xóa lịch sử trò chuyện.");
  };

  const handleSend = async (content) => {
    const text = content?.trim();
    if (!text || loading) return;

    pushMessage("user", text);
    setInput("");
    setLoading(true);

    try {
      const reply = await askChatGPT(text);
      pushMessage("assistant", reply);
    } catch (err) {
      console.error("Error calling AI service:", err);
      antdMessage.error("AI đang gặp sự cố, vui lòng thử lại sau.");
      pushMessage(
        "assistant",
        "⚠️ Xin lỗi, mình đang gặp chút trục trặc kỹ thuật. Bạn vui lòng thử lại sau giây lát nhé!"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    // Keep container for this message centered
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
         <Card bordered={false} className="shadow-lg rounded-2xl mt-8">
           <Empty description="Vui lòng đăng nhập để sử dụng AI Coach." />
         </Card>
       </div>
    );
  }

  return (
    // *** CHANGED: Cập nhật chiều cao (100px -> 96px cho header h-24) ***
    <div className="h-[calc(100vh-96px)] w-full flex flex-col bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 gap-4">

        {/* Header Section */}
        <Card
          bordered={false}
          className="shadow-sm rounded-xl border border-t-4 border-t-green-600 border-slate-100 bg-white flex-shrink-0"
          bodyStyle={{ padding: "1rem 1.5rem" }}
        >
          <div className="flex justify-between items-start mb-3">
             <Space align="start" size="middle">
                {/* *** CHANGED: Tăng kích thước avatar 40 -> 48 *** */}
                <Avatar src={assistantIntro.avatar} size={48} icon={<RobotOutlined />} className="mt-1" />
                <div>
                  <Title level={5} className="!font-semibold !text-slate-800 !mb-0">{assistantIntro.name}</Title>
                  {/* *** CHANGED: Tăng cỡ chữ text-xs -> text-sm *** */}
                  <Text type="secondary" className="text-sm">EduPath AI Coach (GPT-4o-mini)</Text>
                </div>
             </Space>
             <Tag color="cyan" className="rounded-full mt-1">GPT-4o-mini</Tag>
          </div>
          {/* *** CHANGED: Tăng cỡ chữ !text-sm -> !text-base *** */}
          <Paragraph className="!text-base !text-slate-600 !mb-3">
            AI chỉ mang tính gợi ý — hãy tham khảo thêm ý kiến thật trước khi ra quyết định nhé 🌱
          </Paragraph>
          <Space wrap size={[8, 8]}>
            {quickPrompts.map((prompt) => (
              <Button
                key={prompt}
                type="text"
                size="small" // Giữ size small nhưng chữ to hơn
                icon={<ThunderboltOutlined />}
                // *** CHANGED: Tăng cỡ chữ !text-xs -> !text-sm ***
                className="!text-sm !rounded-full !bg-green-50 !text-green-700 hover:!bg-green-100 !border-green-100"
                onClick={() => handleSend(prompt)}
              >
                {prompt}
              </Button>
            ))}
          </Space>
        </Card>

        {/* Chat Section Card */}
        <Card
          bordered={false}
          className="shadow-xl rounded-xl bg-white flex-grow flex flex-col overflow-hidden"
          bodyStyle={{ padding: 0, flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
        >
          {/* Messages Area - Scrolls */}
          <div className="flex-grow space-y-4 overflow-y-auto px-4 py-5 bg-slate-50 scroll-smooth">
            {/* List and Loading indicator */}
             <List
               dataSource={displayMessages}
               renderItem={(item) => (
                 // *** CHANGED: Tăng khoảng cách mb-3 -> mb-4 ***
                 <List.Item className="!border-0 !px-0 !py-0 mb-4">
                   <div className={`flex w-full items-start gap-3 ${ item.role === "user" ? "justify-end" : "justify-start" }`}>
                     {item.role === "assistant" && (
                       // *** CHANGED: Tăng avatar 32 -> 36 ***
                       <Avatar src={assistantIntro.avatar} size={36} icon={<RobotOutlined />} className="flex-shrink-0" />
                     )}
                    <div className={`flex flex-col max-w-[75%] md:max-w-[70%] ${item.role === 'user' ? 'items-end' : 'items-start'}`}>
                       {/* *** CHANGED: Tăng cỡ chữ text-sm -> text-base *** */}
                       <div className={`px-4 py-2 rounded-xl text-base leading-relaxed shadow-sm ${
                           item.role === "user"
                             ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-br-lg"
                             : "bg-gray-100 text-slate-800 rounded-bl-lg"
                         }`}
                       >
                         <p className="whitespace-pre-wrap mb-0">{item.text}</p>
                       </div>
                       {/* *** CHANGED: Tăng cỡ chữ 10px -> text-xs (12px) *** */}
                       <span className="block text-xs text-slate-400 mt-1 px-1">
                          {item.timeLabel}
                       </span>
                     </div>
                      {item.role === "user" && (
                       // *** CHANGED: Tăng avatar 32 -> 36 ***
                       <Avatar src={currentUser.avatar} size={36} icon={<UserOutlined />} className="flex-shrink-0" />
                     )}
                   </div>
                 </List.Item>
               )}
             />
             {loading && (
               <div className="flex justify-start items-start gap-3">
                 <Avatar src={assistantIntro.avatar} size={36} icon={<RobotOutlined />} className="flex-shrink-0" />
                {/* *** CHANGED: Tăng cỡ chữ text-sm -> text-base và padding *** */}
                <div className="flex items-center gap-2 rounded-xl rounded-bl-lg bg-gray-100 px-4 py-3 text-base text-slate-500 shadow-sm">
                   <Spin size="small" />
                   <span>AI đang soạn...</span>
                 </div>
               </div>
             )}
             {/* Scroll anchor */}
            <div ref={chatEndRef} style={{ height: '1px' }} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 bg-white px-3 py-2 flex items-end gap-2">
            <Input.TextArea
              autoSize={{ minRows: 1, maxRows: 5 }}
              placeholder="Nhập câu hỏi tại đây..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPressEnter={(e) => {
                if (!e.shiftKey && !loading) {
                  e.preventDefault();
                  handleSend(input);
                }
              }}
              disabled={loading}
              // *** CHANGED: Tăng cỡ chữ text-sm -> text-base ***
              className="flex-grow text-base rounded-lg border-slate-300 focus:border-green-500 focus:ring focus:ring-green-500/20 transition-all duration-200 resize-none"
              style={{ overflowY: 'auto' }}
            />
            <Button
              type="primary"
              shape="circle"
              onClick={() => handleSend(input)}
              loading={loading}
              disabled={!input.trim()}
              icon={<SendOutlined />}
              // *** CHANGED: Tăng kích thước nút w-8 h-8 -> w-10 h-10 ***
              className="!bg-green-600 hover:!bg-green-700 !border-green-600 hover:!border-green-700 !shadow flex-shrink-0 flex items-center justify-center w-10 h-10"
            />
          </div>
        </Card>

        {/* Clear Chat Button */}
        <div className="flex justify-center mt-2 flex-shrink-0">
          {/* *** CHANGED: Bỏ size="small", tăng cỡ chữ text-xs -> text-sm *** */}
          <Button danger type="text" icon={<DeleteOutlined />} onClick={clearChat} className="text-sm">
            Xóa hội thoại
          </Button>
        </div>

    </div>
  );
};

export default AiChatPage;