export type user = {
  firstName?: string;
  id?: number;
  profileImage?: any;
};

export type userpost = {
  firstName?: string;
  id?: number;
  profileImage?: any;
  lastName?: string;
  location?: string;
  likes?: number;
  comments?: number;
  bookmarks?: number;
  image?: any;
};
export type userstoryitem = { item?: user };

export type userpostitem = { item?: userpost };
export type postCardIconProps = { icon?: any; size?: number; color?: string ,value?:number};
