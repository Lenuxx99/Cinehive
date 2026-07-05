import { Database } from "@/lib/Database";

export class CommentsLikesRepository {

    public async toggleLike(userId: number | string, commentId: number) {
        const found = await Database.query(
            `SELECT 1
         FROM comment_likes
         WHERE user_id = $1 AND comment_id = $2`,
            [userId, commentId]
        );

        if (found?.rowCount && found.rowCount > 0) {
            await Database.query(
                `DELETE FROM comment_likes
             WHERE user_id = $1 AND comment_id = $2`,
                [userId, commentId]
            );

            await Database.query(
                `UPDATE comments
             SET likes_number = GREATEST(likes_number - 1, 0)
             WHERE comment_id = $1`,
                [commentId]
            );

            return { liked: false };
        } else {
            await Database.query(
                `INSERT INTO comment_likes (user_id, comment_id)
             VALUES ($1, $2)`,
                [userId, commentId]
            );

            await Database.query(
                `UPDATE comments
             SET likes_number = likes_number + 1
             WHERE comment_id = $1`,
                [commentId]
            );

            return { liked: true };
        }
    }

    public async getUserLike(userId: number, commentId: number): Promise<boolean> {
        const result = await Database.query(
            `SELECT 1
         FROM comment_likes
         WHERE user_id = $1 AND comment_id = $2
         LIMIT 1`,
            [userId, commentId]
        );
        
        return (result.rowCount ?? 0) > 0;
    }

    public async getLikesById(commentId: number, userId?: number) {
        const likesResult = await Database.query(
            `SELECT COUNT(*) AS likes_count
         FROM comment_likes
         WHERE comment_id = $1`,
            [commentId]
        );
        console.log(likesResult)
        const likesCount = Number(likesResult.rows[0].likes_count);

        if (userId == null) {
            return { likesCount };
        }

        const likedResult = await Database.query(
            `SELECT 1
         FROM comment_likes
         WHERE comment_id = $1 AND user_id = $2`,
            [commentId, userId]
        );

        return {
            likesCount,
            liked: (likedResult.rowCount ?? 0) > 0
        };
    }
}
