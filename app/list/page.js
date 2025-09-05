// Next.js 라이브러리
import Link from "next/link";

// Next-auth 라이브러리
import { getServerSession } from "next-auth";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

// 내부 컴포넌트 및 유틸
import { connectDB } from "@/util/database";
import ListItem from "@/component/ListItem";
import Button from "@/component/Button";

export const dynamic = "force-dynamic";

const List = async () => {
  const client = await connectDB;
  const db = client.db("forum");
  const res = await db.collection("post").find().toArray();
  const user = await getServerSession(authOptions);
  return (
    <div className="min-h-screen bg-gradient-to-br py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 헤더 영역 */}
        <div className="flex justify-between items-center mb-8 gap-2">
          <h1 className="text-xl font-bold text-gray-800">게시글 목록</h1>
          <Link href="/write" className="inline-flex items-center px-3 py-3 bg-gradient-to-r font-semibold rounded-xl">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Link>
          <Link href="/" className="inline-flex items-center px-3 py-3 font-semibold rounded-xl">
          ← 
          </Link>
          {user?.user?.name ? <Button text={"로그아웃"} onClick={"signOut"} /> : ""}
        </div>

        {/* 게시글 목록 */}
        <div className="space-y-4">
          {res.map((post) => (
            <ListItem post={post} key={post._id.toString()} />
          ))}
        </div>

        {/* 게시글이 없을 때 */}
        {res.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">아직 게시글이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default List;
