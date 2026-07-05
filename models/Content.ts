export class Content {
  private contentId: number | null;
  private title: string;
  private type: string;
  private year: string | null;
  private rating: number | null;
  private backdrop: string | null;
  private tmdbId : number
  constructor(
    contentId: number | null,
    title: string,
    type: string,
    year: string | null,
    rating: number | null,
    backdrop: string | null,
    tmdbId: number
  ) {
    this.contentId = contentId;
    this.title = title;
    this.type = type;
    this.year = year;
    this.rating = rating;
    this.backdrop = backdrop;
    this.tmdbId = tmdbId;
  }

  // Getter
  public getContentId(): number | null {
    return this.contentId;
  }

  public getTitle(): string {
    return this.title;
  }

  public getType(): string {
    return this.type;
  }

  public getYear(): string | null {
    return this.year;
  }

  public getRating(): number | null {
    return this.rating;
  }

  public getBackdrop(): string | null {
    return this.backdrop;
  }

  public getTmdbId(): number {
    return this.tmdbId;
  }

  // Setter
  public setTitle(title: string): void {
    if (!title || title.trim().length < 1) {
      throw new Error("Titel darf nicht leer sein");
    }
    this.title = title;
  }

  public setType(type: string): void {
    if (type !== "movie" && type !== "series") {
      throw new Error("Type muss 'movie' oder 'series' sein");
    }
    this.type = type;
  }

  public setYear(year: string | null): void {
    this.year = year;
  }

  public setRating(rating: number | null): void {
    if (rating !== null && (rating < 0 || rating > 10)) {
      throw new Error("Rating muss zwischen 0 und 10 liegen");
    }
    this.rating = rating;
  }

  public setBackdrop(backdrop: string | null): void {
    this.backdrop = backdrop;
  }

  // JSON
  public toJSON() {
    return {
      content_id: this.contentId,
      title: this.title,
      type: this.type,
      year: this.year,
      rating: this.rating,
      backdrop: this.backdrop,
      tmdbId: this.tmdbId
    };
  }

  // Klassenmethode
  public static fromRow(row: any): Content {
    return new Content(
      row.content_id,
      row.title,
      row.type,
      row.year,
      row.rating,
      row.backdrop,
      row.tmdb_id
    );
  }
}