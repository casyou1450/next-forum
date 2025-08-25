import PostView from "@/component/PostView";
import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";
const Detail = async ({params}) => {
  console.log(params.id)
  const id = params.id;
  const client = await connectDB;
  const db = client.db("forum");
  const res = await db.collection("post").findOne({ _id: new ObjectId(id) });
  console.log("글 번호 "+ res)
  return <PostView res={res} />;
};

export default Detail;
