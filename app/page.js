import Button from "@/component/Button";
import { getServerSession } from "next-auth";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export const dynamic = "force-dynamic";
const Home = async () => {
  const user = await getServerSession(authOptions);

  return (
    <div className="min-h-screen  flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-700 mb-8">Forum</h1>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user?.user?.name ? (
            <>
              <a href="/write" className="px-3 py-3 font-medium rounded-lg shadow-sm">
                글쓰기
              </a>
              <a href="/list" className="px-3 py-3 font-medium rounded-lg shadow-sm">
                목록보기
              </a>
              <Button text={"로그아웃"} onClick={"signOut"} />
            </>
          ) : (
            <>
              <Button text={"로그인"} onClick={"signIn"} />
              <Button text={"회원가입"} onClick={"signUp"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default Home;
