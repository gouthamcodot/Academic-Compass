import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Academic Compass - empowering Your Educational Journey",
    description: "At Academic Compass, we specialise in turning your educational aspirations into reality. Expert guidance and support for institutions and students.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className="antialiased">{children}</body>
        </html>
    );
}
