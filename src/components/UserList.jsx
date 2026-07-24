import UserCard from "./UserCard";

const UserList = () => {
  const users = [
    {
      id: 1,
      name: "Мырзабек",
      age: 20,
      city: "Бишкек",
      active: true,
      img: "/images/11.png",
    },
    {
      id: 2,
      name: "Айбек",
      age: 22,
      city: "Ош",
      active: false,
      img: "/images/22.png",
    },
    {
      id: 3,
      name: "Айжан",
      age: 19,
      city: "Каракол",
      active: true,
      img: "/images/33.png",
    },
    {
      id: 4,
      name: "Нурсултан",
      age: 25,
      city: "Талас",
      active: false,
      img: "/images/44.png",
    },
  ];

  return (
    <div className="user-list">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
        />
      ))}
    </div>
  );
};

export default UserList;