"use client";

import { useRouter } from "next/navigation";

const Button = ({ link }) => {
  const router = useRouter();
  return (
    <button className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
      onClick={() => {
        router.push("/detail/" + link);
      }}
    >
      View
    </button>
  );
};

export default Button;
