import { Outlet, useNavigation } from "react-router-dom";
import DrawerAppBar from "../UI/Navbar/DrawerAppBar";
import Footer from "../UI/Footer/Footer";
import Loading from "../UI/Loading/Loading";

const AppLayout = () => {
  const navigation = useNavigation();
  if (navigation.state === "loading") return <Loading />;
  return (
    <>
      <DrawerAppBar />
      <Outlet />
      <Footer />
    </>
  );
};

export default AppLayout;
