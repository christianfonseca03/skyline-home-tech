import Header from "../components/Header";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <>
      <Header />
      <main className="bg-homePageGray-100 text-white min-h-screen flex flex-col items-center justify-center px-4">
        <div className="bg-bgBlue-200 rounded-xl shadow-lg p-8 max-w-md w-full flex flex-col items-center text-center animate-fadeIn">
          <div className="mb-6 text-accent">
            <CheckCircle size={80} className="animate-pulse" />
          </div>
          
          <h1 className="text-4xl pb-2 font-bold text-accent">
            Congratulations!
          </h1>
          
          <h2 className="text-xl font-medium mb-8">
            You have successfully scheduled your appointment!
          </h2>
          
          <p className="text-gray-300 mb-8">
            We&apos;ve sent a confirmation email with all the details. Our team is looking forward to serving you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Link href="/" 
                  className="bg-bgBlue-500 hover:bg-bgBlue-600 text-white py-3 px-6 rounded-lg transition-all duration-300 flex-1 text-center">
              Return Home
            </Link>
            <Link href="/myAccount" 
                  className="bg-accent hover:bg-accent/90 text-white py-3 px-6 rounded-lg transition-all duration-300 flex-1 text-center">
              My Account
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
