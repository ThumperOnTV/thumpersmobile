"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { Button } from "../components/ui/button"
import { cn } from "../lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const faqResponses: Record<string, string> = {
  "areas": "We proudly serve Wichita, Kansas and all surrounding areas including Andover, Derby, Haysville, Goddard, Maize, Park City, and more. We bring our mobile service directly to your home or workplace!",
  "hours": "Our business hours are Monday through Friday from 7:00 AM to 6:00 PM, Saturday from 8:00 AM to 4:00 PM. We also offer emergency roadside services on Sundays for urgent situations.",
  "diesel": "Yes, we work on diesel trucks! Our certified technicians are experienced with both gas and diesel engines, including heavy-duty work trucks and fleet vehicles.",
  "diagnostics": "Absolutely! We offer comprehensive computer diagnostics using professional-grade equipment. We can diagnose check engine lights, electrical issues, and much more right at your location.",
  "quote": "Getting a quote is easy! You can either fill out our online quote form on the 'Get a Quote' page, call us directly at (316) 555-1234, or describe your issue here and we'll help guide you.",
  "payment": "We accept all major credit cards, debit cards, cash, and can also work with some fleet accounts. Payment is due upon completion of service.",
  "emergency": "Yes, we offer emergency roadside assistance and repairs! For urgent situations, call us directly at (316) 555-1234 and we'll do our best to assist you as quickly as possible.",
  "services": "We offer a full range of mobile mechanic services including diagnostics, brake repair, engine repair, oil changes, electrical work, suspension, tune-ups, battery replacement, alternator/starter repair, A/C diagnostics, and pre-purchase inspections.",
}

function getResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes("area") || lowerMessage.includes("location") || lowerMessage.includes("where") || lowerMessage.includes("service area") || lowerMessage.includes("come to")) {
    return faqResponses.areas
  }
  if (lowerMessage.includes("hour") || lowerMessage.includes("open") || lowerMessage.includes("time") || lowerMessage.includes("schedule") || lowerMessage.includes("when")) {
    return faqResponses.hours
  }
  if (lowerMessage.includes("diesel") || lowerMessage.includes("truck")) {
    return faqResponses.diesel
  }
  if (lowerMessage.includes("diagnostic") || lowerMessage.includes("check engine") || lowerMessage.includes("scan")) {
    return faqResponses.diagnostics
  }
  if (lowerMessage.includes("quote") || lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("estimate")) {
    return faqResponses.quote
  }
  if (lowerMessage.includes("payment") || lowerMessage.includes("pay") || lowerMessage.includes("credit") || lowerMessage.includes("cash") || lowerMessage.includes("accept")) {
    return faqResponses.payment
  }
  if (lowerMessage.includes("emergency") || lowerMessage.includes("urgent") || lowerMessage.includes("roadside") || lowerMessage.includes("breakdown")) {
    return faqResponses.emergency
  }
  if (lowerMessage.includes("service") || lowerMessage.includes("offer") || lowerMessage.includes("do you") || lowerMessage.includes("what can")) {
    return faqResponses.services
  }
  
  return "Thanks for reaching out! For the fastest response, please call us at (316) 555-1234 or fill out our quote form. If you have a specific question about our services, hours, service areas, or payment methods, feel free to ask!"
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi there! Welcome to Thumper's Torque & Tune. How can I help you today? Feel free to ask about our services, hours, service areas, or anything else!",
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const response = getResponse(input)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 800)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105",
          isOpen && "scale-0 opacity-0"
        )}
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] bg-card border border-border rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-foreground/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Thumper&apos;s Assistant</h3>
              <p className="text-xs text-primary-foreground/70">Online</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-primary-foreground/20 rounded-lg transition-colors"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full shrink-0",
                  message.role === "assistant"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {message.role === "assistant" ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <div
                className={cn(
                  "max-w-[80%] p-3 rounded-2xl text-sm",
                  message.role === "assistant"
                    ? "bg-secondary text-secondary-foreground rounded-tl-none"
                    : "bg-primary text-primary-foreground rounded-tr-none"
                )}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-secondary text-secondary-foreground p-3 rounded-2xl rounded-tl-none">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 bg-input border border-border rounded-full text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
              disabled={!input.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  )
}
