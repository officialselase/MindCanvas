import { type User, type InsertUser, type Story, type InsertStory, type UpdateStory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getStory(id: string): Promise<Story | undefined>;
  createStory(story: InsertStory): Promise<Story>;
  updateStory(id: string, updates: UpdateStory): Promise<Story | undefined>;
  getAllStories(): Promise<Story[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private stories: Map<string, Story>;

  constructor() {
    this.users = new Map();
    this.stories = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getStory(id: string): Promise<Story | undefined> {
    return this.stories.get(id);
  }

  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = randomUUID();
    const story: Story = {
      ...insertStory,
      id,
      status: insertStory.status || "processing",
      characterImageUrl: insertStory.characterImageUrl || null,
      backgroundImageUrl: insertStory.backgroundImageUrl || null,
      interactiveElements: insertStory.interactiveElements || [],
      createdAt: new Date(),
    };
    this.stories.set(id, story);
    return story;
  }

  async updateStory(id: string, updates: UpdateStory): Promise<Story | undefined> {
    const existingStory = this.stories.get(id);
    if (!existingStory) {
      return undefined;
    }

    const updatedStory: Story = {
      ...existingStory,
      ...updates,
    };
    
    this.stories.set(id, updatedStory);
    return updatedStory;
  }

  async getAllStories(): Promise<Story[]> {
    return Array.from(this.stories.values());
  }
}

export const storage = new MemStorage();
