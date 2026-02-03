import { useState } from "react";
import FormInput from "../components/FormInput";

function Create({ onAdd }) {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [jurusan, setJurusan] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (nama.trim() === "") return;

    onAdd({
      id: Date.now(),
      nama,
      nim,
      jurusan,
    });

    setNama("");
    setNim("");
    setJurusan("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Tambah Mahasiswa</h2>

      <FormInput
        label="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <FormInput
        label="NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />

      <FormInput
        label="Jurusan"
        value={jurusan}
        onChange={(e) => setJurusan(e.target.value)}
      />

      <div className="form-buttons">
        <button className="btn-save">Simpan</button>
      </div>
    </form>
  );
}

export default Create;
