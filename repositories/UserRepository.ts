import { Database } from "@/lib/Database";
import { User } from "@/models/User";

export class UserRepository {

  public async findAll(): Promise<User[]> {

    const result = await Database.query(
      `SELECT user_id, name, avatar, email, password, comments_number
       FROM users
       ORDER BY user_id ASC`
    );

    return result.rows.map(row => User.fromRow(row));

  }

  public async findById(user_id: number): Promise<User | null> {
    const result = await Database.query(
      `SELECT 
       u.user_id,
       u.name,
       u.avatar,
       u.email,
       u.password,
       u.comments_number,
       (
         SELECT COUNT(*)
         FROM comment_likes cl
         WHERE cl.user_id = u.user_id
       ) AS liked_number
     FROM users u
     WHERE u.user_id = $1`,
      [user_id]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return User.fromRow(result.rows[0]);
  }

  public async findByName(name: string): Promise<User | null> {

    const result = await Database.query(
      `SELECT user_id, name, avatar, email, password, comments_number
       FROM users
       WHERE name = $1`,
      [name]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return User.fromRow(result.rows[0]);

  }

  public async create(user: User): Promise<User> {

    const result = await Database.query(
      `INSERT INTO users (name, avatar, email, password)
       VALUES ($1, $2, $3, $4)
       RETURNING user_id, name, avatar, email, password, comments_number`,
      [
        user.getName(),
        user.getAvatar(),
        user.getEmail(),
        user.getPassword()
      ]
    );

    return User.fromRow(result.rows[0]);

  }

  public async update(user: User): Promise<User | null> {

    if (user.getUserId() === null) {
      throw new Error("User ID fehlt");
    }

    const result = await Database.query(
      `UPDATE users
       SET name = $1,
           avatar = $2,
           email = $3,
           password = $4
       WHERE user_id = $5
       RETURNING user_id, name, avatar, email, password, comments_number`,
      [
        user.getName(),
        user.getAvatar(),
        user.getEmail(),
        user.getPassword(),
        user.getUserId()
      ]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return User.fromRow(result.rows[0]);

  }

  public async delete(id: number): Promise<boolean> {

    const result = await Database.query(
      "DELETE FROM users WHERE user_id = $1",
      [id]
    );

    return (result.rowCount ?? 0) > 0;

  }

}