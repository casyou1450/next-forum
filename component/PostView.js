const PostView = ({ res }) => {
  console.log(res)
  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* 제목 영역 */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{res.title}</h2>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                작성일: {res.date}
              </p>
            </div>
          </div>
          
          {/* 내용 영역 */}
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
              {res.content}
            </p>
          </div>
          
          {/* 하단 버튼 영역 */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-center">
            <button className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors">
              ← 목록으로
            </button>
            <div className="space-x-3">
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                수정
              </button>
              <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                삭제
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostView;
