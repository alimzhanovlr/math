export interface Topic {
  id: string;
  titleKk: string;
  summaryKk: string;
  notes: NoteSection[];
  questions: Question[];
}

export interface NoteSection {
  heading: string;
  body: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: Option[];
  correctOptionId: string;
}

export interface Option {
  id: string;
  text: string;
  explanation: string;
}
