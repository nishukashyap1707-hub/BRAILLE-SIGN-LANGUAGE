export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const CFG = {
  lessons: {
    label: 'Lessons',
    cols: ['title', 'track', 'diff'],
    blank: {
      title: '',
      track: 'braille',
      topic: '',
      diff: 'Easy',
      sample: '',
      meaning: '',
      explain: '',
      ex: '',
    },
    fields: [
      ['title', 'Title'],
      ['track', 'Track', ['braille', 'sign']],
      ['topic', 'Topic'],
      ['diff', 'Difficulty', DIFFICULTIES],
      ['sample', 'Sample'],
      ['meaning', 'Meaning'],
    ],
  },
  signs: {
    label: 'Signs',
    cols: ['word', 'cat', 'diff'],
    blank: {
      word: '',
      cat: '',
      diff: 'Easy',
      emoji: '',
      meaning: '',
      ex: '',
      rel: [],
    },
    fields: [
      ['word', 'Word'],
      ['cat', 'Category'],
      ['diff', 'Difficulty', DIFFICULTIES],
      ['emoji', 'Emoji'],
      ['meaning', 'Meaning'],
      ['ex', 'Example'],
    ],
  },
};

const X = (cols, fields, blank) => ({
  cols,
  fields: [...fields, ['diff', 'Difficulty', DIFFICULTIES]],
  blank: {
    ...blank,
    diff: 'Easy',
  },
});

export const LSC = {
  braille: [
    'Braille Content',
    [
      {
        id: 'bc1',
        title: 'Hello',
        text: 'hello',
        diff: 'Easy',
      },
      {
        id: 'bc2',
        title: 'Water',
        text: 'water',
        diff: 'Easy',
      },
    ],
    X(
      ['title', 'text', 'diff'],
      [
        ['title', 'Title'],
        ['text', 'Text'],
      ],
      {
        title: '',
        text: '',
      },
    ),
  ],
  questions: [
    'Questions',
    [
      {
        id: 'q1',
        q: 'Which letter is the first Braille cell?',
        answer: 'a',
        topic: 'Braille Alphabet',
        diff: 'Easy',
      },
    ],
    X(
      ['q', 'answer', 'topic'],
      [
        ['q', 'Question'],
        ['answer', 'Answer'],
        ['topic', 'Topic'],
      ],
      {
        q: '',
        answer: '',
        topic: '',
      },
    ),
  ],
  tests: [
    'Daily Tests',
    [
      {
        id: 't1',
        name: 'Daily Mixed Test',
        count: '10',
        minutes: '15',
        diff: 'Medium',
      },
    ],
    X(
      ['name', 'count', 'minutes'],
      [
        ['name', 'Name'],
        ['count', 'Questions'],
        ['minutes', 'Minutes'],
      ],
      {
        name: '',
        count: '10',
        minutes: '15',
      },
    ),
  ],
  resources: [
    'Resources',
    [
      {
        id: 'r1',
        title: 'What is Braille?',
        category: 'Awareness',
        diff: 'Easy',
      },
    ],
    X(
      ['title', 'category'],
      [
        ['title', 'Title'],
        ['category', 'Category'],
      ],
      {
        title: '',
        category: '',
      },
    ),
  ],
  activities: [
    'Activities',
    [
      {
        id: 'a1',
        name: 'Learn Braille Numbers',
        type: 'Lesson',
        diff: 'Easy',
      },
    ],
    X(
      ['name', 'type'],
      [
        ['name', 'Name'],
        ['type', 'Type'],
      ],
      {
        name: '',
        type: '',
      },
    ),
  ],
};
