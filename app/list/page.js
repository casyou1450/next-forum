import { connectDB } from "@/util/database";
import ListItem from "@/component/ListItem";

const List = async () => {
  const client = await connectDB;
  const db = client.db("forum");
  const res = await db.collection("post").find().toArray();
  return (
    <div className="flex flex-col gap-3">
      {res.map((post) => {
        return <ListItem post={post} key={post._id.toString()} />;
      })}
    </div>
  );
};

export default List;
