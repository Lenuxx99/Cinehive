import { Database } from "../lib/Database"
import { Favorite } from "../models/Favorites"
import { Content } from "../models/Content"

export class FavoritesRepository {

    public async findAll(user_id: number): Promise<Content[]> {

        const result = await Database.query(
            `SELECT c.content_id, title, type, year, rating, backdrop, tmdb_id
       FROM favorites as f
       JOIN content as c ON f.content_id = c.content_id
       WHERE f.user_id = $1`,
            [user_id]
        );

        return result.rows.map(row => Content.fromRow(row));
    }

    public async findByType(user_id: number, type: string): Promise<Content[]> {
        const result = await Database.query(
            `SELECT c.content_id, title, type, year, rating, backdrop, tmdb_id
         FROM favorites as f
         JOIN content as c ON f.content_id = c.content_id
         WHERE f.user_id = $1 AND c.type = $2`,
            [user_id, type]
        );

        return result.rows.map(row => Content.fromRow(row));
    }


    // es kann sein das hier was geändert werden
    public async create(
        user_id: number,
        title: string,
        type: string,
        year: string,
        rating: number,
        backdrop: string,
        tmdbId: number 
    ): Promise<Content> {

        // 1️⃣ prüfen ob content schon existiert
        let content = await Database.query(
            `SELECT content_id 
     FROM content
     WHERE title = $1 AND type = $2`,
            [title, type]
        );

        let content_id;

        if (content.rows.length === 0) {
            const newContent = await Database.query(
                `INSERT INTO content (title, type, year, rating, backdrop, tmdb_id)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING content_id`,
                [title, type, year, rating, backdrop, tmdbId]
            );

            content_id = newContent.rows[0].content_id;
        } else {
            content_id = content.rows[0].content_id;
        }
        console.log(content_id)
        await Database.query(
            `INSERT INTO favorites (user_id, content_id)
     VALUES ($1,$2)
     ON CONFLICT (user_id, content_id) DO NOTHING;`,
            [user_id, content_id]
        );

        const result = await Database.query(
            `SELECT c.title, c.type, c.year, c.rating, c.backdrop, tmdb_id
     FROM favorites f
     JOIN content c ON f.content_id = c.content_id
     WHERE f.user_id = $1 AND f.content_id = $2`,
            [user_id, content_id]
        );

        return Content.fromRow(result.rows[0]);
    }

    public async delete(user_id: number, tmdbId: number | string): Promise<boolean> {
        const result = await Database.query(
            `DELETE FROM favorites f
         USING content c
         WHERE f.content_id = c.content_id
         AND f.user_id = $1
         AND c.tmdb_id = $2`,
            [user_id, tmdbId]
        );

        return (result.rowCount ?? 0) > 0;
    }
}

