import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";

const handle = async (request, result) => {
  if (request.method === "POST") {
    try {
      const client = await connectDB;
      const db = client.db("forum");
      const objectId = new ObjectId(request.body.id);
      const deleteResult = await db.collection("post").deleteOne({ _id: objectId });
      console.log("삭제 결과:", deleteResult);
      return result.redirect(302, "/list");
    } catch (error) {
      return result.status(405).json({ message: "Method not allowed" });
    }
  }
};

export default handle;
