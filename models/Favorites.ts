export class Favorite {
  private favoriteId: number | null;
  private userId: number;
  private contentId: number;

  constructor(
    favoriteId: number | null,
    userId: number,
    contentId: number
  ) {
    this.favoriteId = favoriteId;
    this.userId = userId;
    this.contentId = contentId;
  }

  // Getter
  public getFavoriteId(): number | null {
    return this.favoriteId;
  }

  public getUserId(): number {
    return this.userId;
  }

  public getContentId(): number {
    return this.contentId;
  }

  // Setter
  public setUserId(userId: number): void {
    this.userId = userId;
  }

  public setContentId(contentId: number): void {
    this.contentId = contentId;
  }

  // JSON
  public toJSON() {
    return {
      favorite_id: this.favoriteId,
      user_id: this.userId,
      content_id: this.contentId
    };
  }

  // Klassenmethode
  public static fromRow(row: any): Favorite {
    return new Favorite(
      row.favorite_id,
      row.user_id,
      row.content_id
    );
  }
}