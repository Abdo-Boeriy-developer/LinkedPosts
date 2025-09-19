import { useSelector } from "react-redux";
const ProfilePage = () => {
  useSelector((store) => {
    console.log(store);
    console.log("store");
  });

  return <div>ProfilePage</div>;
};

export default ProfilePage;
