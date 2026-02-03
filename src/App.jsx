import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import { getMahasiswa } from "./services/api";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getMahasiswa().then((res) => {
      const fix = res.data.slice(0, 5).map((x) => ({
        id: x.id,
        nama: x.name,
        nim: "23" + x.id + "001",
        jurusan: "Informatika",
      }));
      setItems(fix);
    });
  }, []);

  const handleAdd = (newMhs) => {
    setItems([...items, newMhs]);
  };

  const handleDelete = (id) => {
    setItems(items.filter((x) => x.id !== id));
  };

  const handleEdit = (data) => {
    setSelected(data);
  };

  const handleUpdate = (id, updatedData) => {
    setItems(items.map((x) => (x.id === id ? { ...x, ...updatedData } : x)));
    setSelected(null);
  };

  const filteredItems = items.filter((mhs) =>
    mhs.nama.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      <div className="search-box">
        {" "}
        <input
          placeholder="Cari mahasiswa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />{" "}
      </div>

      {selected ? (
        <Edit
          selected={selected}
          onUpdate={handleUpdate}
          onCancel={() => setSelected(null)}
        />
      ) : (
        <Create onAdd={handleAdd} />
      )}

      <Home items={filteredItems} onDelete={handleDelete} onEdit={handleEdit} />

      <Footer />
    </>
  );
}

export default App;
