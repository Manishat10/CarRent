import Header from "../../common/Header/Header";

const useremail = localStorage.getItem("email");
const username = localStorage.getItem("name");
function Support() {
  return (
    <div>
      {/* {username && useremail && <Header name={username} email={useremail} />} */}
    </div>
  );
}

export default Support;
