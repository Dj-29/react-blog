import { Link } from "react-router-dom";
const Home = ({ form }) => {
  console.log(form);
  return (
    <div className="home">
      <h1>Welcome to your blog</h1>
      <p>This is the best place to share your thoughts and ideas.</p>

      {form.map((el, index) => (
        <Link to={"/post/" + index}>
          <div key={index} className="post">
            <h2>{el.title}</h2>
            <p>{el.content}</p>
          </div>{" "}
        </Link>
      ))}

      <Link to="/form">
        <button>add +</button>
      </Link>
    </div>
  );
};
export default Home;
