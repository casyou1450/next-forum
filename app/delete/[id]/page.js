import DeleteView from "@/component/DeleteView";
import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";

const Delete = async ({ params }) => {
  const id = await params.id;
  const client = await connectDB;
  const db = client.db("forum");
  // ObjectId를 변수로 생성하여 안전성과 가독성 향상
  const objectId = new ObjectId(id);
  const res = await db.collection("post").findOne({ _id: objectId });
  return <DeleteView res={res} />;
};

export default Delete;
