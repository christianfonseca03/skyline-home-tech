"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface MemberStatusProps {
  isMember: boolean;
}

export default function MemberStatus({ isMember }: MemberStatusProps) {
  const router = useRouter();
  
  return (
    <div className="bg-secondary/30 p-6 rounded-2xl shadow-md w-full animate-fadeIn border border-secondary/30 text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-10 w-10 mr-4 ${isMember ? "text-info" : "text-red-500"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMember ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" : "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"}
            />
          </svg>
          <div className="text-left">
            <h2 className="font-bold text-lg">Member Status</h2>
            {isMember ? (
              <span className="text-info font-medium">You are already a member!</span>
            ) : (
              <span className="text-red-500 font-medium">You are not a member yet</span>
            )}
          </div>
        </div>
        
        {!isMember && (
          <button
            className="mt-2 md:mt-0 bg-info text-white px-4 py-2 rounded-full shadow hover:brightness-110 hover:saturate-125"
            onClick={() => router.push("/membership")}
          >
            <Link href="/membership" className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Become a member
            </Link>
          </button>
        )}
      </div>
    </div>
  );
}
