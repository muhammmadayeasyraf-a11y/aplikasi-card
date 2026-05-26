function StudentCard({ student, deleteStudent }) {

  return (
    <div className="card">

      {/* Foto */}
      <img
        src={student.image}
        alt={student.name}
      />

      {/* Nama */}
      <h2>{student.name}</h2>

      {/* Badge */}
      <span className="badge">
        {student.class}
      </span>

      {/* Info */}
      <p className="info">
        🎂 Umur: {student.age} Tahun
      </p>

      <p className="info">
        📍 Asal: {student.origin}
      </p>

      <p className="info">
        🎮 Hobi: {student.hobby}
      </p>

      {/* Tombol */}
      <button
        className="delete-btn"
        onClick={() => deleteStudent(student.id)}
      >
        Hapus
      </button>

    </div>
  );
}

export default StudentCard;