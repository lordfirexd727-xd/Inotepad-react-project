import Navbar from "@/components/Navbar";
import HomeContent from "../components/Home";
import Notestate from "@/context/notes/Notestate";

export default function HomePage() {
  return (
    <Notestate>
      <Navbar />
      <HomeContent />
    </Notestate>
  );
}