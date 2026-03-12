import React, { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, User, Bot, Sparkles } from 'lucide-react';

type Message = {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
};

const SUGGESTIONS = [
  "现在在做什么?",
  "有哪些作品?",
  "怎么联系你?"
];

const BOT_RESPONSES: Record<string, string> = {
  "现在在做什么?": "最近在搭自己的个人主页, 整理作品集, 同时也正在学习用 AI 工具进行产品化尝试。如果你也对内容策划和 AI 结合感兴趣，欢迎交流！",
  "有哪些作品?": "我在内容策划、AI 应用方面都有一些探索。目前整理中的包括一些自媒体内容策划案、AI 辅助写作工具的使用心得，以及现在你看到的这个个人主页！具体的作品集可以在我们后续的深度对话中慢慢聊。",
  "怎么联系你?": "可以通过邮件或社交媒体联系到我。由于这个是数字分身，如果你有具体合作意向，建议在聊天框留下你的需求，Susie 本人看到后会通过相应渠道回复你。或者直接发送'获取联系方式'。"
};

const DEFAULT_RESPONSE = "哈喽！我是 Susie 的数字分身。我了解关于 Susie 的职业、作品和兴趣。你可以问我上面的问题，或者直接输入你想了解的内容。";
const DINGDANGMAO_AVATAR_SRC =
  "https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_05b987db-2440-4424-8195-05d8320bdc9b.jpg";

const ChatSection = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: DEFAULT_RESPONSE,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = scrollRef.current?.querySelector('[data-radix-scroll-area-viewport]');
    if (viewport) {
      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      let botResponse = BOT_RESPONSES[text] || "这个问题我还在学习中呢。不过 Susie 本人是个喜欢把复杂问题讲成人话的内容策划，也许你可以换个方式问问关于她的职业或作品？";
      
      if (text.toLowerCase().includes('联系')) {
        botResponse = BOT_RESPONSES["怎么联系你?"];
      } else if (text.toLowerCase().includes('作品')) {
        botResponse = BOT_RESPONSES["有哪些作品?"];
      } else if (text.toLowerCase().includes('现在') || text.toLowerCase().includes('做什么')) {
        botResponse = BOT_RESPONSES["现在在做什么?"];
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-10 px-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
      <div className="flex items-center space-x-2 mb-4">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-primary">数字分身对话区</h2>
      </div>

      <Card className="border-2 border-primary/10 shadow-xl overflow-hidden bg-white/50 backdrop-blur-sm">
        <ScrollArea className="h-[450px] p-4 pr-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                  <Avatar className="h-10 w-10 mt-1 flex-shrink-0 border border-primary/10 shadow-sm">
                    {msg.role === 'bot' ? (
                      <>
                        <AvatarImage src={DINGDANGMAO_AVATAR_SRC} alt="叮当猫" />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot className="h-5 w-5" />
                        </AvatarFallback>
                      </>
                    ) : (
                      <>
                        <AvatarImage src={DINGDANGMAO_AVATAR_SRC} alt="叮当猫" />
                        <AvatarFallback className="bg-secondary text-primary">
                          <User className="h-5 w-5" />
                        </AvatarFallback>
                      </>
                    )}
                  </Avatar>
                  <div
                    className={`rounded-2xl px-4 py-2 text-sm md:text-md shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-none'
                        : 'bg-white text-foreground border border-primary/5 rounded-tl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10 border border-primary/10">
                    <AvatarImage src={DINGDANGMAO_AVATAR_SRC} alt="叮当猫" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white border border-primary/5 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <CardFooter className="p-4 border-t bg-white flex flex-col gap-4">
          <div className="flex flex-wrap gap-2 w-full">
            {SUGGESTIONS.map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                className="text-xs border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-full"
                onClick={() => handleSend(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex w-full items-center space-x-2"
          >
            <Input
              placeholder="输入你的问题..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-secondary/30 border-none focus-visible:ring-primary/30"
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isTyping}
              className="rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
      
      <p className="text-center text-xs text-muted-foreground mt-4 italic opacity-70">
        AI 数字分身基于 Susie 的个人信息生成，回答内容仅供参考
      </p>
    </div>
  );
};

export default ChatSection;
