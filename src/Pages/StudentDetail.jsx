import { useParams, Link } from "react-router-dom";

const allStudents = [
  { id: 1, name: "Alice", course: "math" },
  { id: 2, name: "Bob", course: "science" },
  { id: 3, name: "Charlie", course: "math" },
];

function StudentDetail() {
  const { id } = useParams();
  const student = allStudents.find((s) => s.id.toString() === id);

  if (!student) return <p>Student not found</p>;

  return (
    <div>
      <h2>Student Detail</h2>
      <p>
        <strong>Name:</strong> {student.name}
      </p>
      <p>
        <strong>Course:</strong> {student.course}
      </p>
      <Link to="/dashboard/students" className="btn">
        Back to Students
      </Link>
    </div>
  );
}

export default StudentDetail;