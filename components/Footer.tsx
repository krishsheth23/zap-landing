import Link from "next/link";
import { Zap, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-cream pt-12 pb-8 border-t border-gray-soft">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                    {/* Logo & Tagline */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Zap className="w-8 h-8 fill-dark text-dark" />
                            <span className="text-2xl font-black tracking-tighter italic">Zap!</span>
                        </Link>
                        <p className="text-gray-500 font-medium text-center md:text-left text-sm max-w-xs">
                            Connecting the world, one document at a time. The fastest way to send urgent papers.
                        </p>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-6">
                        <a href="#" className="p-3 bg-white rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                            <Instagram className="w-5 h-5 text-dark" />
                        </a>
                        <a href="#" className="p-3 bg-white rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                            <Twitter className="w-5 h-5 text-dark" />
                        </a>
                        <a href="#" className="p-3 bg-white rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                            <Linkedin className="w-5 h-5 text-dark" />
                        </a>
                        <a href="#" className="p-3 bg-white rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                            <Facebook className="w-5 h-5 text-dark" />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-400 border-t border-gray-200 pt-8">
                    <p>© 2024 Zap! Delivery Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-dark">Privacy Policy</Link>
                        <Link href="#" className="hover:text-dark">Terms of Service</Link>
                        <Link href="#" className="hover:text-dark">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
