import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";

const handle = async (request, result) => {
  if (request.method === "POST") {
    try {
      console.log("=== EDIT API 호출됨 ===");
      console.log("전체 body:", request.body);
      console.log("ID:", request.body.id);

      const date = new Date();
      const client = await connectDB;
      const db = client.db("forum");

      // await db.collection("post").updateOne(
      //   { _id: new ObjectId(request.body.id) },  // 직접 updateOne 안에서 ObjectId 생성
      //   {
      //     $set: {
      //       title: request.body?.title,
      //       content: request.body?.content,
      //       edit_date: date.toLocaleDateString()
      //     }
      //   }
      // );
      const objectId = new ObjectId(request.body.id);

      const updateResult = await db.collection("post").updateOne(
        { _id: objectId },
        {
          $set: {
            title: request.body?.title,
            content: request.body?.content,
            edit_date: date.toLocaleDateString(),
          },
        }
      );

      console.log("업데이트 결과:", updateResult);
      return result.redirect(302, "/list");
    } catch (error) {
      console.error("수정 에러:", error);
      return result.status(500).json({ error: error.message });
    }
  }

  return result.status(405).json({ message: "Method not allowed" });
};

export default handle; 
