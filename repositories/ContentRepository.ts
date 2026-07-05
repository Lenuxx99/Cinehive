import { Database } from "@/lib/Database";
import { Content } from "@/models/Content";
// wird nicht genutzt
export class UserRepository {

  public async findAll(): Promise<Content[]> {

    const result = await Database.query(
      `SELECT content_id, title, type, year, rating, backdrop, tmdb_id
       FROM content`
    );

    return result.rows.map(row => Content.fromRow(row));

  }

  public async findType(type: string): Promise<Content | null> {

    const result = await Database.query(
      `SELECT content_id, title, type, year, rating, backdrop, tmdb_id
       FROM content
       WHERE name = $1`,
      [type]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return Content.fromRow(result.rows[0]);

  }

  public async addcontent(content: Content): Promise<Content> {

    const result = await Database.query(
      `INSERT INTO users (title, type, year, rating, backdrop, tmdb_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING content_id, title, type, year, rating, backdrop`,
      [
        content.getTitle(),
        content.getType(),
        content.getYear(),
        content.getRating(),
        content.getBackdrop(),
        content.getTmdbId(),
      ]
    );

    return Content.fromRow(result.rows[0]);

  }

//   public async update(user: User): Promise<User | null> {

//     if (user.getUserId() === null) {
//       throw new Error("User ID fehlt");
//     }

//     const result = await Database.query(
//       `UPDATE users
//        SET name = $1,
//            avatar = $2,
//            email = $3,
//            password = $4
//        WHERE user_id = $5
//        RETURNING user_id, name, avatar, email, password, comments_number, liked_number`,
//       [
//         user.getName(),
//         user.getAvatar(),
//         user.getEmail(),
//         user.getPassword(),
//         user.getUserId()
//       ]
//     );

//     if (result.rows.length === 0) {
//       return null;
//     }

//     return User.fromRow(result.rows[0]);

//   }

  public async delete(tmdbId: number): Promise<boolean> {

    const result = await Database.query(
      "DELETE FROM content WHERE tmdb_id = $1",
      [tmdbId]
    );

    return (result.rowCount ?? 0) > 0;

  }

}