export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">회원가입</h2>
          <p className="mt-2 text-sm text-gray-600">새 계정을 만들어보세요</p>
        </div>
        
        <form method="POST" action="/api/auth/signup" className="mt-8 space-y-6">
          <div className="space-y-4">
            <input 
              name="name" 
              type="text" 
              placeholder="이름" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              required
            />
            <input 
              name="email" 
              type="email" 
              placeholder="이메일" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              required
            />
            <input 
              name="password" 
              type="password" 
              placeholder="비밀번호" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          >
            회원가입
          </button>
        </form>
        
        <div className="text-center">
          <a href="/" className="text-sm text-gray-600 hover:text-gray-900">
            ← 홈으로 돌아가기
          </a>
        </div>
      </div>
    </div>
  )
}