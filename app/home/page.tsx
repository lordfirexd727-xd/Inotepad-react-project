import Navbar from "@/components/Navbar";
import Alerts from "@/components/Alert";

export default function Home() {
  return (
    <>
      <Navbar />
      <Alerts />
      <div className="container my-3">
        <h1>Home Page</h1>
        <p>Welcome to my website!</p>
      </div>
    </>
  );
}