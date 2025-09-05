'use client'
import { useRouter } from "next/navigation";
const ListItem = ({ post }) => {
  const router = useRouter();
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-100">
      <div className="p-6">
        {/* 제목과 날짜 영역 */}
        <div className="flex items-start justify-between mb-4">
          <h4 className="text-xl font-bold text-gray-800 flex-1 mr-4">{post.title}</h4>
          <div className="flex items-center space-x-2">
            <p className="text-sm text-gray-500 whitespace-nowrap">{post.date ? new Date(post.date).toLocaleDateString("ko-KR") : "날짜 없음"}</p>
          </div>
        </div>

        {/* 내용 영역 */}
        <div className="mb-4">
          <p className="text-gray-600 leading-relaxed line-clamp-3">{post.content}</p>
        </div>

        {/* 하단 버튼 영역 */}
        <div className="flex gap-2 justify-end items-center pt-4 border-t border-gray-100">
          <button
            className="px-3 py-1 bg-blue-100 text-blue-800  hover:bg-blue-200 transition-colors text-xs font-medium rounded-full"
            onClick={() => {
              router.push("/detail/" + post._id);
            }}
          >
            View
          </button>
          <button
            className="px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 transition-colors text-xs font-medium rounded-full"
            onClick={() => {
              fetch('/api/delete', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id: post._id }),
              }).then(() => {
                window.location.href = '/list';
              });
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListItem;
