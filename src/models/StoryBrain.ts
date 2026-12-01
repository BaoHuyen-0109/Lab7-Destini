import { STORY_DATA } from '../constants/storyData';
import { Story } from './Story';

export type ChoiceNumber = 1 | 2;

/**
 * Manages story progression, choice branching via nextStory1/nextStory2,
 * and visibility state for the second choice button.
 */
export class StoryBrain {
  private readonly _storyData: readonly Story[];
  private _storyNumber = 0;

  constructor(storyData: readonly Story[] = STORY_DATA) {
    if (storyData.length === 0) {
      throw new Error('StoryBrain requires at least one story node.');
    }
    this._storyData = storyData;
  }

  private resolveStory(storyNumber: number): Story {
    return this._storyData[storyNumber] ?? this._storyData[0];
  }

  /** Returns the current active story index. */
  getStoryNumber(): number {
    return this._storyNumber;
  }

  /** Returns the Story object at the given (or active) index. */
  getCurrentStory(storyNumber: number = this._storyNumber): Story {
    return this.resolveStory(storyNumber);
  }

  /** Returns the main story narrative text (storyTitle) for the given or active node. */
  getStory(storyNumber: number = this._storyNumber): string {
    return this.resolveStory(storyNumber).storyTitle;
  }

  /** Returns the text for choice 1 at the given or active node. */
  getChoice1(storyNumber: number = this._storyNumber): string {
    return this.resolveStory(storyNumber).choice1;
  }

  /** Returns the text for choice 2 at the given or active node. */
  getChoice2(storyNumber: number = this._storyNumber): string {
    return this.resolveStory(storyNumber).choice2;
  }

  /** Computes the next story index from nextStory1 or nextStory2 without mutating state. */
  getNextStoryNumber(
    choiceNumber: ChoiceNumber,
    storyNumber: number = this._storyNumber
  ): number {
    const current = this.resolveStory(storyNumber);
    const target = choiceNumber === 1 ? current.nextStory1 : current.nextStory2;
    return target >= 0 && target < this._storyData.length ? target : 0;
  }

  /** Advances the internal story index based on the chosen option and returns the new index. */
  nextStory(choiceNumber: ChoiceNumber): number {
    this._storyNumber = this.getNextStoryNumber(choiceNumber, this._storyNumber);
    return this._storyNumber;
  }

  /** Resets the story progression back to the opening scene (index 0). */
  restart(): void {
    this._storyNumber = 0;
  }

  /**
   * Controls Visibility of the second choice button:
   * visible during branching choices, hidden at story endings.
   */
  buttonShouldBeVisible(storyNumber: number = this._storyNumber): boolean {
    return this.resolveStory(storyNumber).hasSecondChoice();
  }

  /** Returns true when the given or active story node is a terminal ending. */
  isEnding(storyNumber: number = this._storyNumber): boolean {
    return !this.buttonShouldBeVisible(storyNumber);
  }

  /** Returns the total number of terminal endings in the story graph. */
  getTotalEndingsCount(): number {
    return this._storyData.filter((story) => !story.hasSecondChoice()).length;
  }
}
