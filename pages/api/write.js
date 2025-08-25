import { connectDB } from "@/util/database";

const handle = async (request, result) => {
  if (request.method === "POST") {
    try {
      const date = new Date();
      const client = await connectDB;
      const db = client.db("forum");
      await db.collection("post").insertOne({
        title: request.body?.title,
        content: request.body?.content,
        date: date.toLocaleDateString(),
      });
      return result.redirect(302,'/list')
    } catch (error) {
      return result.status(405).json({ message: "Method not allowed" });
    }
  }
};

export default handle;
