export class User {
  private userId: number | null;
  private name: string;
  private avatar: string | null;
  private email: string;
  private password: string;
  private commentsNumber: number;
  private likedNumber: number;

  constructor(
    userId: number | null,
    name: string,
    avatar: string | null,
    email: string,
    password: string,
    commentsNumber: number = 0,
    likedNumber: number = 0
  ) {
    this.userId = userId;
    this.name = name;
    this.avatar = avatar;
    this.email = email;
    this.password = password;
    this.commentsNumber = commentsNumber;
    this.likedNumber = likedNumber;
  }

  // Getter
  public getUserId(): number | null {
    return this.userId;
  }

  public getName(): string {
    return this.name;
  }

  public getAvatar(): string | null {
    return this.avatar;
  }

  public getEmail(): string {
    return this.email;
  }

  public getPassword(): string {
    return this.password;
  }

  public getCommentsNumber(): number {
    return this.commentsNumber;
  }

  public getLikedNumber(): number {
    return this.likedNumber;
  }

  // Setter
  public setName(name: string): void {
    if (!name || name.length < 2) {
      throw new Error("Name muss mindestens 2 Zeichen haben");
    }
    this.name = name;
  }

  public setAvatar(avatar: string | null): void {
    this.avatar = avatar;
  }

  public setEmail(email: string): void {
    if (!email.includes("@")) {
      throw new Error("Ungültige Email");
    }
    this.email = email;
  }

  public setPassword(password: string): void {
    if (!password || password.length < 6) {
      throw new Error("Passwort muss mindestens 6 Zeichen haben");
    }
    this.password = password;
  }

  public setCommentsNumber(commentsNumber: number): void {
    if (commentsNumber < 0) {
      throw new Error("commentsNumber darf nicht negativ sein");
    }
    this.commentsNumber = commentsNumber;
  }

  public setLikedNumber(likedNumber: number): void {
    if (likedNumber < 0) {
      throw new Error("likedNumber darf nicht negativ sein");
    }
    this.likedNumber = likedNumber;
  }

  // JSON
  public toJSON() {
    return {
      user_id: this.userId,
      name: this.name,
      avatar: this.avatar,
      email: this.email,
      password: this.password,
      comments_number: this.commentsNumber,
      liked_number: this.likedNumber
    };
  }

  // Klassenmethode
  public static fromRow(row: any): User {
    return new User(
      row.user_id,
      row.name,
      row.avatar,
      row.email,
      row.password,
      row.comments_number ?? 0,
      row.liked_number ?? 0
    );
  }
}