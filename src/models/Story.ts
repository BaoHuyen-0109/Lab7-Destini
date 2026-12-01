export interface StoryParams {
  storyTitle: string;
  choice1: string;
  choice2: string;
  nextStory1: number;
  nextStory2: number;
}

/**
 * Represents a single interactive story node with two choices and their target indices.
 */
export class Story {
  readonly storyTitle: string;
  readonly choice1: string;
  readonly choice2: string;
  readonly nextStory1: number;
  readonly nextStory2: number;

  constructor({
    storyTitle,
    choice1,
    choice2,
    nextStory1,
    nextStory2,
  }: StoryParams) {
    this.storyTitle = storyTitle;
    this.choice1 = choice1;
    this.choice2 = choice2;
    this.nextStory1 = nextStory1;
    this.nextStory2 = nextStory2;
  }

  /** Returns true when this story node offers a second choice. */
  hasSecondChoice(): boolean {
    return this.choice2.trim().length > 0;
  }
}
