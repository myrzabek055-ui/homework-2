import { Card, Tag } from "antd";

const UserCard = ({ user }) => {
  return (
    <Card
      className="user-card"
      cover={
        <img
          className="user-card__image"
          src={user.img}
          alt={user.name}
        />
      }
    >
      <div className="user-card__content">
            <h2 className="user-card__name">{user.name}</h2>

            <div className="user-card__info">
                <span>🎂 Возраст</span>
                <strong>{user.age}</strong>
            </div>

            <div className="user-card__info">
                <span>📍 Город</span>
                <strong>{user.city}</strong>
            </div>

            {user.active && (
                <Tag className="user-card__tag" color="green">
                ✔ Active
                </Tag>
            )}
        </div>
                </Card>
  );
};

export default UserCard;