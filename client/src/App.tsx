import { Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import VideoCall from "./pages/video-call/VideoCall";
import SocketProvider from "./context/Socket";
import Login from "./pages/authentication/Login";
import Signup from "./pages/authentication/Signup";
import { Bounce, ToastContainer } from "react-toastify";
import AuthProvider from "./context/Auth";
import PeerProvider from "./context/Peer";
import RoomProvider from "./context/Room";

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <RoomProvider>

          <Routes>
            <Route index element={<Home />}></Route>
            <Route path="login" element={<Login />}></Route>
            <Route path="signup" element={<Signup />}></Route>

            <Route path=":roomId" element={
              <PeerProvider>
                <VideoCall />
              </PeerProvider>
            }></Route>
          </Routes>

          <ToastContainer
            pauseOnHover
            transition={Bounce}
            newestOnTop
          />

        </RoomProvider>
      </SocketProvider>
    </AuthProvider>
  )
}

export default App