const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-700 mb-8">Forum</h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="/write" className="px-8 py-3 bg-pink-200 text-pink-800 font-medium rounded-lg hover:bg-pink-300 transition-colors shadow-sm">
            글쓰기
          </a>
          <a href="/list" className="px-8 py-3 bg-blue-200 text-blue-800 font-medium rounded-lg hover:bg-blue-300 transition-colors shadow-sm">
            목록보기
          </a>
          <a href="/log" className="px-8 py-3 bg-purple-200 text-purple-800 font-medium rounded-lg hover:bg-purple-300 transition-colors shadow-sm">
            로그
          </a>
        </div>
      </div>
    </div>
  );
};
export default Home;
