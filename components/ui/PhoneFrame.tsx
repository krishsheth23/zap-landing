"use client";

import React from "react";

// Simple utility to join classes if @lib/utils doesn't exist
function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ");
}

interface PhoneFrameProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
}

export function PhoneFrame({ className, children, ...props }: PhoneFrameProps) {
    return (
        <div
            className={cn(
                "relative z-10 mx-auto select-none",
                "w-full h-full aspect-[390/844] max-w-[400px]",
                className
            )}
            {...props}
        >
            {/* 1. Ground Shadow (Soft Ambient) */}
            <div className="absolute top-[2%] left-[2%] w-[96%] h-[96%] bg-black/50 blur-3xl translate-y-8 -z-20 rounded-[4rem]"></div>

            {/* 2. Titanium Body (Machined Metal Edge) */}
            {/* Uses box-shadows to simulate the curved metal rim lighting */}
            <div className="absolute inset-0 bg-[#2b2b2b] rounded-[3.5rem] ring-1 ring-white/10 z-0 overflow-hidden shadow-[inset_0_0_8px_2px_rgba(0,0,0,0.4),_inset_0_0_0_2px_#3a3a3a]">
                {/* Metallic sheen gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#555] via-[#2a2a2a] to-[#111] opacity-80"></div>
            </div>

            {/* 3. Physical Buttons */}
            <div className="absolute top-28 -left-[3px] w-[3px] h-7 bg-[#252525] rounded-l-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] z-[-1]"></div> {/* Silent */}
            <div className="absolute top-44 -left-[3px] w-[3px] h-14 bg-[#252525] rounded-l-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] z-[-1]"></div> {/* Vol Up */}
            <div className="absolute top-64 -left-[3px] w-[3px] h-14 bg-[#252525] rounded-l-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] z-[-1]"></div> {/* Vol Down */}
            <div className="absolute top-48 -right-[3px] w-[3px] h-20 bg-[#252525] rounded-r-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] z-[-1]"></div> {/* Power */}

            {/* 4. Display Assembly (Bezel + Screen) */}
            {/* The gap between this and the outer body represents the frame thickness */}
            <div className="absolute inset-[3px] bg-black rounded-[3.3rem] shadow-[0_0_0_1px_rgba(0,0,0,1)] overflow-hidden z-10">

                {/* 5. The Actual Screen (Active Area) */}
                {/* Bezel is just the spacing between the outer container and this one */}
                <div className="absolute inset-[10px] bg-black rounded-[2.7rem] overflow-hidden relative">
                    {children}

                    {/* Glass Properties */}
                    {/* Hard reflection line */}
                    <div className="absolute -inset-[100%] top-[-50%] bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-12 pointer-events-none z-[100]"></div>
                    {/* Inner bezel depth shadow */}
                    <div className="absolute inset-0 shadow-[inset_0_0_20px_0_rgba(0,0,0,0.8)] pointer-events-none z-[100]"></div>
                </div>

                {/* 6. Dynamic Island */}
                {/* Floating precisely in the bezel area, overlapping screen slightly */}
                <div className="absolute top-[22px] left-1/2 -translate-x-1/2 z-50">
                    <div className="w-[124px] h-[36px] bg-black rounded-full flex items-center justify-around px-4 shadow-sm border border-white/5">
                        {/* Selfie Camera (Hidden in black but physically there) */}
                        <div className="w-3 h-3 rounded-full bg-[#111] shadow-[inset_0_0_2px_rgba(255,255,255,0.1)]"></div>
                        {/* FaceID Sensors */}
                        <div className="w-2 h-2 rounded-full bg-[#0a0a0a] opacity-50"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
