import { ObjectId } from "mongodb";
import { connectDB } from "@/util/database";
import EditView from "@/component/EditView";

const Edit = async ({ params }) => {
  const id = await params.id;
  const client = await connectDB;
  const db = client.db("forum");
  const objectId = new ObjectId(id);
  const res = await db.collection("post").findOne({ _id: objectId });
  return <EditView res={res} />;
};

export default Edit;
