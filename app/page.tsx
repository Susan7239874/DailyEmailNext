"use client";
import { BookOpenCheck } from "lucide-react";
import Card from "@/components/Card";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [email, setEmail] = useState<string>("");
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const handleSubscribe = () => {
    fetch("/api/subscribe", {
      method: "POST",
      body: JSON.stringify({
        email,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          toast.error(data.error);
        } else {
          toast.success("订阅成功");
        }
      })
      .catch(() => {
        toast.error("订阅失败");
      })
      .finally(() => {
        setEmail("");
      });
  };

  //   try {
  //     const response = await fetch("/api/subscribe", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         email,
  //       }),
  //     });

  //     if (response.ok) {
  //       setIsSubscribed(true);
  //     } else {
  //       console.error("订阅失败:", response.status, response.statusText);
  //     }
  //   } catch (error) {
  //     console.error("请求错误:", error);
  //   }
  // };
  return (
    <div className="min-h-screen bg-white">
      {/* header */}
      <header className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <BookOpenCheck />
          <h1 className="text-2xl font-bold">Daily News</h1>
        </div>
        <nav className="flex items-center gap-6">
          <a href="/" className="hover:text-gray-500">
            About
          </a>
          <a href="/" className="hover:text-gray-500">
            Contact
          </a>
        </nav>
      </header>
      {/* main */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6">Daily Briefs of AI</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        {/* input subscribe button */}
        <div className="text-center flex items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full max-w-md p-3 border border-gray-300  rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={handleSubscribe}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition-colors"
          >
            Subscribe
          </button>
        </div>
        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          <Card
            title="AI"
            description="How AI is reshaping the future of medicine and personal wellness."
          />
          <Card
            title="Startups"
            description="How AI is revolutionizing finance with fraud detection and portfolio management."
          />
          <Card
            title="Tech"
            description="How AI is transforming education with personalized learning and adaptive teaching."
          />
        </div>
      </div>
    </div>
  );
}
