import { auth } from "@/auth";

const Home = async () => {
  const session = await auth();

  console.log("SESSION:::", session);
  return (
    <>
      <h1 className="h1-bold text-light-500">Welcome to Next.js</h1>
    </>
  );
};

export default Home;
