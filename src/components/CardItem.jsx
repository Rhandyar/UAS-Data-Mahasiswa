function CardItem({ data, onDelete, onEdit }) {
  return (
    <div className="card">
      <h3>{data.nama}</h3>
      <p>NIM: {data.nim}</p>
      <p>Jurusan: {data.jurusan}</p>

      <div className="btn-group">
        <button className="btn-edit" onClick={() => onEdit(data)}>
          Edit
        </button>

        <button className="btn-delete" onClick={() => onDelete(data.id)}>
          Hapus
        </button>
      </div>
    </div>
  );
}

export default CardItem;
