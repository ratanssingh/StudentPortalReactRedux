import { Link, useSearchParams } from "react-router-dom";

const allStudents = [
  { id: 1, name: "Alice", course: "math" },
  { id: 2, name: "Bob", course: "science" },
  { id: 3, name: "Charlie", course: "math" },
];

function Students() {
  const [searchParams, setSearchParams] = useSearchParams();
  const courseFilter = searchParams.get("course");

  const filteredStudents = courseFilter
    ? allStudents.filter((s) => s.course === courseFilter)
    : allStudents;

  return (
    <div>
      <h2>Students List</h2>
      <div className="student-filters">
        <button className="btn" onClick={() => setSearchParams({ course: "math" })}>
          Math Students
        </button>
        <button className="btn" onClick={() => setSearchParams({ course: "science" })}>
          Science Students
        </button>
        <button className="btn" onClick={() => setSearchParams({})}>
          Show All
        </button>
      </div>

      <ul className="students-list">
        {filteredStudents.map((student) => (
          <li key={student.id}>
            <Link to={`${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Students;