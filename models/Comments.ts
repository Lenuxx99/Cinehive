export type CommentRow = {
    comment_id: number | null ;
    user_id: number;
    tmdb_id: number ;
    media_type: string | "movie" | "tv";
    comment: string;
    date: string | null;
    likes_number: number;
    season: number | null;
    episode: number | null;
};

export class Comments {
    private commentId: number | null;
    private userId: number;
    private tmdbId: number;
    private mediaType: string | "movie" | "tv";
    private comment: string;
    private date: string | null;
    private likesNumber: number = 0;
    private season: number | null;
    private episode: number | null;

    constructor(
        commentId: number | null,
        userId: number,
        tmdbId: number,
        mediaType: "movie" | "tv",
        comment: string,
        date: string | null,
        likesNumber: number = 0,
        season: number | null,
        episode: number | null
    ) {
        this.commentId = commentId;
        this.userId = userId;
        this.tmdbId = tmdbId;
        this.mediaType = mediaType;
        this.comment = comment;
        this.date = date;
        this.likesNumber = likesNumber;
        this.season = season;
        this.episode = episode;
    }

    public getCommentId(): number | null {
        return this.commentId;
    }

    public getUserId(): number {
        return this.userId;
    }

    public getTmdbId(): number {
        return this.tmdbId;
    }

    public getMediaType(): string |"movie" | "tv" {
        return this.mediaType;
    }

    public getComment(): string {
        return this.comment;
    }

    public getDate(): string | null {
        return this.date;
    }

    public getLikesNumber(): number {
        return this.likesNumber;
    }

    public getSeason(): number | null {
        return this.season;
    }

    public getEpisode(): number | null {
        return this.episode;
    }

    public setCommentId(commentId: number | null): void {
        this.commentId = commentId;
    }

    public setUserId(id: number): void {
        this.userId = id;
    }

    public setTmdbId(tmdbId: number): void {
        this.tmdbId = tmdbId;
    }

    public setMediaType(mediaType: "movie" | "tv"): void {
        this.mediaType = mediaType;
    }

    public setComment(comment: string): void {
        this.comment = comment;
    }

    public setDate(date: string): void {
        this.date = date;
    }

    public setLikesNumber(likesNumber: number): void {
        this.likesNumber = likesNumber;
    }

    public setSeason(season: number | null): void {
        this.season = season;
    }

    public setEpisode(episode: number | null): void {
        this.episode = episode;
    }

    public toJSON() {
        return {
            commentId: this.commentId,
            userId: this.userId,
            tmdbId: this.tmdbId,
            mediaType: this.mediaType,
            comment: this.comment,
            date: this.date,
            likesNumber: this.likesNumber,
            season: this.season,
            episode: this.episode
        };
    }

    public static fromRow(row: any): Comments {
        return new Comments(
            row.comment_id,
            row.user_id,
            row.tmdb_id,
            row.media_type,
            row.comment,
            row.date,
            row.likes_number,
            row.season,
            row.episode
        );
    }
}