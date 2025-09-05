"use client";
import Link from "next/link";
import { useState, useRef } from "react";

const Write = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleRef = useRef();
  const contentRef = useRef();
  const handleTitle = (e) => {
    setTitle(e.target.value);
  };
  const handleContent = (e) => {
    setContent(e.target.value);
  };
  const refCheck = () => {
    focusTitle();
    focusContent();
  };
  const focusTitle = () => {
    titleRef.current.focus();
  };

  const focusContent = () => {
    contentRef.current.focus();
  };
  return (
    <div className="py-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">새 글 작성</h3>

          <form action="/api/write" method="POST" className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                제목
              </label>
              <input id="title" name="title" type="text" value={title} ref={titleRef} onChange={handleTitle} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors" placeholder="제목을 입력하세요" />
            </div>

            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                내용
              </label>
              <textarea id="content" name="content" value={content} ref={contentRef} onChange={handleContent} rows="6" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none" placeholder="내용을 입력하세요" />
            </div>

            <div className="flex justify-center gap-3">
              <Link href="/list" className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
                목록
              </Link>
              <button type="submit" onClick={refCheck} className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
                작성 완료
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Write;
