import { useState } from "react";

function Edit({ selected, onUpdate, onCancel }) {
  const [nama, setNama] = useState(selected.nama);
  const [nim, setNim] = useState(selected.nim);
  const [jurusan, setJurusan] = useState(selected.jurusan);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (nama.trim() === "" || nim.trim() === "" || jurusan.trim() === "")
      return;

    onUpdate(selected.id, {
      nama,
      nim,
      jurusan,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Mahasiswa</h2>

      <input
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <input
        placeholder="NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />

      <input
        placeholder="Jurusan"
        value={jurusan}
        onChange={(e) => setJurusan(e.target.value)}
      />

      <div className="form-buttons">
        <button className="btn-update">Update</button>

        <button type="button" className="btn-cancel" onClick={onCancel}>
          Batal
        </button>
      </div>
    </form>
  );
}

export default Edit;
