"use client";
import { useRouter } from "next/navigation";

const DeleteView = ({ res }) => {
  const router = useRouter();
  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* 하단 버튼 영역 */}
          <form action="/api/delete" method="POST" className="space-y-6">
            <input type="hidden" name="id" value={res._id} />
            <div className="flex justify-center items-center">
              <div className="space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    router.replace("/list");
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  목록
                </button>
                <button type="submit" className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                  삭제
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DeleteView;
