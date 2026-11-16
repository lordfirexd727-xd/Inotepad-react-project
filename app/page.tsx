import Navbar from "@/components/Navbar";
import HomeContent from "../components/Home";
import Notestate from "@/context/notes/Notestate";
import Alert from "@/components/Alert";

export default function HomePage() {
  return (
    <Notestate>
      <Navbar />
      <Alert message="This is a simple warning alert!" />
      <HomeContent />
    </Notestate>
  );
}