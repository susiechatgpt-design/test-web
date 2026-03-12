import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Heart, Lightbulb } from 'lucide-react';

const ProfileSection = () => {
  return (
    <div className="flex flex-col items-center space-y-6 py-10 px-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="relative">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 blur-md"></div>
        <Avatar className="h-32 w-32 border-2 border-primary/20">
          <AvatarImage src="https://miaoda-site-img.cdn.bcebos.com/images/baidu_image_search_05b987db-2440-4424-8195-05d8320bdc9b.jpg" alt="Susie" />
          <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">Susie</AvatarFallback>
        </Avatar>
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-primary">Susie</h1>
        <p className="text-lg text-muted-foreground font-medium">一个正在学习用 AI 做产品的内容策划</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl mt-8">
        <Card className="border-none shadow-sm bg-secondary/50 hover:bg-secondary transition-colors duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-white rounded-full shadow-sm">
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">现在主要在做</h3>
              <p className="text-sm text-muted-foreground mt-1">整理自己的作品和写作方向</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-secondary/50 hover:bg-secondary transition-colors duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-white rounded-full shadow-sm">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">兴趣</h3>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                <Badge variant="outline" className="bg-white border-primary/10 text-primary">AI 应用</Badge>
                <Badge variant="outline" className="bg-white border-primary/10 text-primary">写作</Badge>
                <Badge variant="outline" className="bg-white border-primary/10 text-primary">旅行</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-secondary/50 hover:bg-secondary transition-colors duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-white rounded-full shadow-sm">
              <Lightbulb className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">特色特点</h3>
              <p className="text-sm text-muted-foreground mt-1">喜欢把复杂问题讲成人话</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfileSection;
