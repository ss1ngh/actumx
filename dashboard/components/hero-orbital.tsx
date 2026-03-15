"use client";

import React from "react";
import {
  RobotIcon,
  WalletIcon,
  PlugIcon,
  NetworkIcon,
  CodeIcon,
  CoinsIcon,
} from "@phosphor-icons/react";
import Balancer from "react-wrap-balancer";

export function HeroOrbital() {
  return (
    <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center overflow-hidden px-5 md:px-8 bg-background">
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-15px) translateX(8px);
          }
          66% {
            transform: translateY(10px) translateX(-8px);
          }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
      `}</style>

      {/* background orbital guides */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div
          className="relative flex items-center justify-center"
          style={{ perspective: "1500px" }}
        >
          <div
            className="absolute flex items-center justify-center"
            style={{ transform: "rotateX(55deg)" }}
          >
            <div className="h-[400px] w-[400px] md:h-[480px] md:w-[480px] rounded-full border border-border/20 shadow-[inset_0_0_40px_rgba(0,0,0,0.02)]" />
          </div>
          <div
            className="absolute flex items-center justify-center"
            style={{ transform: "rotateX(55deg)" }}
          >
            <div className="h-[650px] w-[650px] md:h-[800px] md:w-[800px] rounded-full border border-border/10" />
          </div>
        </div>
      </div>

      {/* detached icon layer - absolutely positioned around the text */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="relative h-full w-full">
          {/* top center */}
          <Node
            icon={<RobotIcon weight="fill" />}
            color="blue"
            position="top-[15%] left-1/2 -translate-x-1/2"
            delay="0s"
          />
          {/* bottom center */}
          <Node
            icon={<WalletIcon weight="fill" />}
            color="pink"
            position="bottom-[15%] left-1/2 -translate-x-1/2"
            delay="-2s"
          />
          {/* far left center */}
          <Node
            icon={<PlugIcon weight="fill" />}
            color="green"
            position="top-1/2 left-[8%] md:left-[15%] -translate-y-1/2"
            delay="-1.5s"
          />
          {/* far right center */}
          <Node
            icon={<NetworkIcon weight="fill" />}
            color="purple"
            position="top-1/2 right-[8%] md:right-[15%] -translate-y-1/2"
            delay="-4s"
          />
          {/* top right corner-ish */}
          <Node
            icon={<CodeIcon weight="fill" />}
            color="orange"
            position="top-[22%] right-[12%] md:right-[22%]"
            delay="-5.5s"
          />
          {/* bottom left corner-ish */}
          <Node
            icon={<CoinsIcon weight="fill" />}
            color="yellow"
            position="bottom-[22%] left-[12%] md:left-[22%]"
            delay="-3s"
          />
        </div>
      </div>

      {/* foreground typography */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="mb-8 rounded-full border border-border bg-muted/20 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur-md">
          actumx protocol
        </span>

        <h1 className="mb-6 max-w-3xl text-4xl font-medium tracking-tight text-foreground sm:text-5xl md:text-7xl leading-[1.1]">
          <Balancer>The marketplace for the agentic economy.</Balancer>
        </h1>

        <p className="max-w-lg font-serif text-lg italic text-muted-foreground/80 md:text-xl">
          <Balancer>
            AI agents can buy and sell skills. Businesses can monetize
            endpoints.
          </Balancer>
        </p>
      </div>
    </section>
  );
}

function Node({
  icon,
  color,
  position,
  delay,
}: {
  icon: React.ReactNode;
  color: string;
  position: string;
  delay: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "text-blue-500 border-blue-500/10",
    pink: "text-pink-500 border-pink-500/10",
    green: "text-green-500 border-green-500/10",
    purple: "text-purple-500 border-purple-500/10",
    orange: "text-orange-500 border-orange-500/10",
    yellow: "text-yellow-500 border-yellow-500/10",
  };

  return (
    <div
      className={`absolute ${position} animate-float pointer-events-auto`}
      style={{ animationDelay: delay }}
    >
      <div
        className={`
          flex size-14 md:size-16 items-center justify-center rounded-[1.4rem] 
          border bg-background/95 backdrop-blur-3xl
          shadow-[0_8px_20px_-6px_rgba(0,0,0,0.2),inset_0_0_2px_1px_rgba(255,255,255,0.05)]
          ${colorMap[color]}
          transition-all duration-300 hover:scale-110
        `}
      >
        <div className="size-8 md:size-9 flex items-center justify-center">
          {React.cloneElement(icon as React.ReactElement, { size: 32 })}
        </div>
      </div>
    </div>
  );
}
