import { Database } from "@/lib/Database";
import { Comments } from "@/models/Comments";
type CommentWithUser = {
    comment: Comments;
    user: {
        name: string;
        avatar: string;
        commentsNumber: number;
    };
};
export class CommentsRepository {

    public async findAll(): Promise<Comments[]> {
        const result = await Database.query(
            `SELECT *
         FROM comments AS cm`
        );

        return result.rows.map((row) => Comments.fromRow(row));
    }

    public async findByTmdbId(
        tmdbId: number,
        mediaType: string | null,
        season: number | null,
        episode: number | null
    ): Promise<CommentWithUser[]> {
        const result = await Database.query(
            `SELECT 
            cm.comment_id,
            cm.user_id,
            cm.tmdb_id,
            cm.type,
            cm.comment,
            cm.date,
            cm.likes_number,
            cm.season,
            cm.episode,
            u.name,
            u.avatar,
            u.comments_number
         FROM comments AS cm
         JOIN users as u ON cm.user_id = u.user_id 
         WHERE cm.tmdb_id = $1
           AND cm.type = $2
           AND ((cm.season = $3) OR (cm.season IS NULL AND $3 IS NULL))
           AND ((cm.episode = $4) OR (cm.episode IS NULL AND $4 IS NULL))`,
            [tmdbId, mediaType, season, episode]
        );

        return result.rows.map((row) => ({
            comment: Comments.fromRow(row),
            user: {
                name: row.name,
                avatar: row.avatar,
                commentsNumber: row.comments_number,
            },
        }));
    }
    public async create(comment: Comments): Promise<Comments> {
        const result = await Database.query(
            `INSERT INTO comments (
            user_id,
            tmdb_id,
            type,
            comment,
            date,
            likes_number,
            season,
            episode
        )
        VALUES ($1, $2, $3, $4, NOW(), 0, $5, $6)
        RETURNING
            comment_id,
            user_id,
            tmdb_id,
            type,
            comment,
            date,
            likes_number,
            season,
            episode`,
            [
                comment.getUserId(),
                comment.getTmdbId(),
                comment.getMediaType(),
                comment.getComment(),
                comment.getSeason(),
                comment.getEpisode()
            ]
        );
        await Database.query(
            `UPDATE users
            SET comments_number = (
            SELECT COUNT(*)
            FROM comments
            WHERE comments.user_id = users.user_id
            )
            WHERE user_id = $1`,
            [comment.getUserId()]
        );
        return Comments.fromRow(result.rows[0]);
    }
    public async refreshCommentsCount(userId: number): Promise<void> {
        await Database.query(
            `UPDATE users
     SET comments_number = (
       SELECT COUNT(*)
       FROM comments
       WHERE comments.user_id = users.user_id
     )
     WHERE user_id = $1`,
            [userId]
        );
    }

    public async decrementLiked(userId: number): Promise<void> {

        await Database.query(
            `UPDATE users
     SET liked_number = liked_number - 1
     WHERE user_id = $1`,
            [userId]
        );

    }
}