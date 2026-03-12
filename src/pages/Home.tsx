import React from 'react';
import ProfileSection from '@/components/LinAnHome/ProfileSection';
import ChatSection from '@/components/LinAnHome/ChatSection';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Mail, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  const scrollToChat = () => {
    document.getElementById('chat')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/10 selection:text-primary">
      {/* 顶部导航 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-primary/5 px-6 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-md shadow-primary/20">
            林
          </div>
          <span className="font-bold text-xl tracking-tight text-primary">Susie 的个人主页</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-6 mr-6">
            <a href="#profile" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">个人简介</a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">作品集</a>
            <a href="#chat" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">数字分身</a>
          </div>
          <Button 
            variant="default" 
            size="sm" 
            className="rounded-full shadow-lg shadow-primary/10"
            onClick={scrollToChat}
          >
            联系我
          </Button>
        </div>
      </nav>

      {/* 这里的 Padding Top 是为了避开固定导航栏 */}
      <main className="pt-20 pb-16 max-w-7xl mx-auto">
        {/* 第一部分：个人信息 */}
        <section id="profile" className="w-full">
          <ProfileSection />
        </section>

        <div className="px-4 py-8 max-w-4xl mx-auto opacity-30">
          <Separator className="bg-primary/20" />
        </div>

        {/* 第二部分：数字分身聊天 */}
        <section id="chat" className="w-full">
          <ChatSection />
        </section>
      </main>

      {/* 页脚 */}
      <footer className="border-t border-primary/5 bg-secondary/30 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8">
          <div className="flex space-x-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110">
              <Github className="h-6 w-6" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110">
              <Mail className="h-6 w-6" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110">
              <Instagram className="h-6 w-6" />
            </a>
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground font-medium">© 2026 Susie 个人主页 · 用 AI 赋能内容</p>
            <p className="text-xs text-muted-foreground/50">简约 · 清爽 · 科技感</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
