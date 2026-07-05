export class Recently {
  private recentlyId: number | null;
  private userId: number;
  private contentId: number;

  constructor(
    recentlyId: number | null,
    userId: number,
    contentId: number,
    watchedDate: Date | null
  ) {
    this.recentlyId = recentlyId;
    this.userId = userId;
    this.contentId = contentId;
  }

  // Getter
  public getRecentlyId(): number | null {
    return this.recentlyId;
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
      recently_id: this.recentlyId,
      user_id: this.userId,
      content_id: this.contentId,
    };
  }

  // Klassenmethode
  public static fromRow(row: any): Recently {
    return new Recently(
      row.recently_id,
      row.user_id,
      row.content_id,
      row.watched_date ? new Date(row.watched_date) : null
    );
  }
}