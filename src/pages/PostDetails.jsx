import { useParams } from "react-router-dom";

const PostDetails = ({ form }) => {
  const { id } = useParams();
  console.log(id);
  return <div>{form[id].title}</div>;
};

export default PostDetails;
