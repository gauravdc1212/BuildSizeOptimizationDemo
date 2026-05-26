import { add } from "../../utils/math";
// import * as math from "../../utils/math";

function DashboardPage() {
  // const result = math.add(10, 20);
  const result = add(10, 20);

  return (
    <div>
      <h1>Dashboard Page</h1>

      <p>Result: {result}</p>
    </div>
  );
}

export default DashboardPage;
