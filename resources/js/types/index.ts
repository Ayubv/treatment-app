export type * from './auth';
export type * from './navigation';
export type * from './ui';

// Add this
export type * from './app';

export interface User {
    id: number;
    name: string;
    avatar?: string | null;
}

export interface Media {
    id: number;
    type: "image" | "video";
    file: string;
}

export interface Comment {
    id: number;
    comment: string;
    created_at: string;

    user: User;

    likes_count?: number;
    is_liked?: boolean;

    replies?: Comment[];
}

export interface Post {
    id: number;
    user_id: number;

    content: string | null;
    created_at: string;

    user: User;

    media: Media[];

    likes_count: number;
    comments_count: number;
    shares_count: number;

    is_liked: boolean;

    comments: Comment[];
}

export interface Share {
    id: number;

    post_id: number | null;
    parent_share_id: number | null;

    user_id: number;

    message: string | null;
    share_type: string;

    shares_count?: number;
    likes_count?: number;
    comments_count?: number;
    is_liked?: boolean;

    user: User;

    post?: Post | null;

    parentShare?: Share | null;

    childShares?: Share[];
comments?: Comment[];

}

export type FeedItem =
    | {
          type: "post";
          created_at: string;
          data: Post;
      }
    | {
          type: "share";
          created_at: string;
          data: Share;
      };
export interface PaginatedPosts {
    data: Post[];

    current_page: number;
    last_page: number;
    per_page: number;
    total: number;

    from: number | null;
    to: number | null;

    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

export interface Activity {
    posts: number;
    likes: number;
    shares: number;
}
