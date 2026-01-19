import React, { useEffect, useState } from "react";
import "./admit.css";

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

function AdmitCard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://examboard-production-d663.up.railway.app/stdadmitcard") // your API URL
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (data.length === 0) return <div>No students found</div>;

  const pages = chunkArray(data, 3); // 3 records per page

  return (
    <div>
      {pages.map((page, pageIndex) => (
        <div className="a4-page" key={pageIndex}>
          {page.map((student) => (
                        <div className="admit-card" key={student._id}>
              <div className="header">
              </div>
              <div className="student-info">
                <p ><strong>ID:</strong> {student.id}</p>
                <p className=" field"><strong >Name:</strong> {student.name} <strong  style={{ marginLeft: "50px" }}>Roll No: </strong>{student.rollNo}</p>
                <p ><strong className="name field">{student.name}</strong></p>
                <p><strong>Class: {student.class}</strong> <strong style={{ marginLeft: "50px" }}>Age:</strong> {student.age}</p>       
                <p><strong>Exam Name:</strong> Sample Exam <strong style={{ marginLeft: "50px" }}> Exam Date:</strong> 2026-01-15</p>
                <p><strong>Exam Center:</strong> ABC School Hall</p>
              </div>
              <div className="footer">
                <p>Signature: ____________________</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default AdmitCard;
