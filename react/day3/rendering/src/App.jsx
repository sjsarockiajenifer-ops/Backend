
import Card from "./components/Card";
import ActionButton from "./components/ActionButton";

const App = () => {
  return (
    <div className="p-5">

      <Card title="Student Details">
        <p>Name: mottu</p>
        <p>Course: B.Sc Computer Science</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

      <div className="flex gap-4 mt-5">
        <Button variant="primary">
          Save
        </Button>

        <Button variant="danger">
          Delete
        </Button>
      </div>

    </div>
  );
};

export default App;
