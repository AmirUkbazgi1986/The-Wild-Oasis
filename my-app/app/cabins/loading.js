import Spinner from "@/app/_components/Spinner";

function loading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p className="text-primary-500 text-xl">Loading cabin data...</p>
    </div>
  );
}

export default loading;
