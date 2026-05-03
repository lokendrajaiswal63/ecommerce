'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { MessageSquare, X, Send, Sparkles, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

function ChatBotContent() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: "Hi! I'm TrustCart AI. I can help you find trusted deals, track orders, or answer product questions. How can I help?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const scrollRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user' as const, content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            // Context gathering
            const context = {
                page: pathname.includes('/product/') ? 'product' : 'page',
                productId: pathname.includes('/product/') ? pathname.split('/').pop() : null,
                orderId: pathname.includes('/tracking/') ? pathname.split('/').pop() : null,
            };

            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [...messages, userMsg], context })
            });

            const data = await res.json();

            setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Floating Trigger */}
            <Button
                className={`fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl shadow-primary/30 z-50 transition-transform hover:scale-105 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
                onClick={() => setIsOpen(true)}
            >
                <MessageSquare className="h-6 w-6" />
            </Button>

            {/* Chat Window */}
            <div className={`fixed bottom-6 right-6 w-[350px] md:w-[400px] z-50 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
                <Card className="h-[500px] flex flex-col shadow-2xl border-primary/20 overflow-hidden">
                    {/* Header */}
                    <div className="bg-primary p-4 flex items-center justify-between text-primary-foreground">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <Avatar className="h-10 w-10 border-2 border-white/20">
                                    <AvatarImage src="/bot-avatar.png" />
                                    <AvatarFallback className="bg-white text-primary font-bold">AI</AvatarFallback>
                                </Avatar>
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-primary rounded-full"></span>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">TrustCart AI</h3>
                                <p className="text-xs opacity-80 flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> Always Online
                                </p>
                            </div>
                        </div>
                        <Button size="icon" variant="ghost" className="text-primary-foreground hover:bg-white/20 rounded-full h-8 w-8" onClick={() => setIsOpen(false)}>
                            <X className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-auto p-4 space-y-4 bg-muted/30" ref={scrollRef}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.role === 'assistant' && (
                                    <Avatar className="h-8 w-8 mr-2 mt-1">
                                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">AI</AvatarFallback>
                                    </Avatar>
                                )}
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm whitespace-pre-wrap ${msg.role === 'user'
                                        ? 'bg-primary text-primary-foreground rounded-br-none'
                                        : 'bg-white border rounded-tl-none shadow-sm'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <Avatar className="h-8 w-8 mr-2 mt-1">
                                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">AI</AvatarFallback>
                                </Avatar>
                                <div className="bg-white border rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1">
                                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce delay-75"></span>
                                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce delay-150"></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Suggestions (Quick Actions) */}
                    {messages.length === 1 && (
                        <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
                            <Button variant="outline" size="sm" className="rounded-full text-xs whitespace-nowrap" onClick={() => { setInput('Help me find a gift'); handleSend(); }}>
                                🎁 Find a gift
                            </Button>
                            <Button variant="outline" size="sm" className="rounded-full text-xs whitespace-nowrap" onClick={() => { setInput('Track my order'); handleSend(); }}>
                                📦 Track Order
                            </Button>
                            <Button variant="outline" size="sm" className="rounded-full text-xs whitespace-nowrap" onClick={() => { setInput('Is this safe?'); handleSend(); }}>
                                🛡️ Safety
                            </Button>
                        </div>
                    )}

                    {/* Input */}
                    <div className="p-3 bg-background border-t">
                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="flex items-center gap-2"
                        >
                            <Input
                                placeholder="Ask anything..."
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                className="rounded-full focus-visible:ring-primary"
                            />
                            <Button type="submit" size="icon" className="rounded-full shrink-0 h-10 w-10" disabled={!input.trim() || loading}>
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </Card>
            </div>
        </>
    );
}

export function ChatBot() {
    return (
        <Suspense fallback={null}>
            <ChatBotContent />
        </Suspense>
    );
}
