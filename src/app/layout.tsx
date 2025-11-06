import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import "./globals.css";
import { ProductProvider } from "./context/ProductContext";

export const metadata = {
  title: "Ethio Marketplace",
  description: "Ethiopian Traditional Products Online",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <ProductProvider>
          <Navbar />
          <main className="min-h-screen p-6">{children}</main>
          <Footer />
          <Chatbot /> {/* Floating chatbot */}
        </ProductProvider>
      </body>
    </html>
  );
}
