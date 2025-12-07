import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Onboarding from "./pages/Onboarding";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import FamilySignup from "./pages/FamilySignup";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import Friends from "./pages/Friends";
import PostDetail from "./pages/PostDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/family-signup" element={<FamilySignup />} />
        <Route path="/home" element={<Feed />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/post/:postId" element={<PostDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
