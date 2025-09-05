"use client";
import { signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Button({ text, onClick }) {
  const router = useRouter();
  const handleClick = async () => {
    if (onClick === "signIn") {
      await signIn();
    } else if (onClick === "signOut") {
      await signOut();
      window.location.href = "/";
    }else if (onClick === "signUp") {
      router.push('/register')
    }
  };

  return (
    <button onClick={handleClick} className="px-3 py-3 font-medium rounded-lg shadow-sm">
      {text}
    </button>
  );
}
