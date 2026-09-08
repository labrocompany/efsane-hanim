export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl?: string;
  authorUid: string;
  createdAt: number;
  updatedAt: number;
};

export type ContactMessage = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  interestArea?: string;
  message: string;
  read: boolean;
  createdAt: number;
};

export type ContactSettings = {
  phone: string;
  email: string;
  address: string;
  officeDescription: string;
  mapQuery: string;
};
