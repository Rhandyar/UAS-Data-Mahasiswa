import CardItem from "../components/CardItem";

function Home({ items, onDelete, onEdit }) {
  return (
    <div className="grid">
      {items.map((mhs) => (
        <CardItem key={mhs.id} data={mhs} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}

export default Home;
