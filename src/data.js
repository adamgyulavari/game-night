const fakeData = {
  categories: [
    {
      name: "History",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How old is the president?",
          answer: "42",
          answerRevealed: false,
          point: 100,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Name the Polygence teams!",
          point: 200,
          answers: [
            {
              revealed: false,
              answer: "alma",
              points: 75,
            },
            {
              revealed: false,
              answer: "barack",
              points: 55,
            },
            {
              revealed: false,
              answer: "citrom",
              points: 35,
            },
          ],
        },
        {
          type: "number",
          played: false,
          revealed: false,
          question: "Guess my favorite number!",
          point: 300,
          answer: "69",
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Name the Polygence teams!",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "alma",
              points: 75,
            },
            {
              revealed: false,
              answer: "barack",
              points: 55,
            },
            {
              revealed: false,
              answer: "citrom",
              points: 35,
            },
          ],
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How old is the president?",
          answer: "42",
          point: 500,
          answerRevealed: false,
        },
      ],
    },
  ],
};

const fakeCategories = [
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
];

const realData = {
  categories: [
    {
      name: "History",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How many years are between the foundation of Hungary and the USA?",
          answer: "881",
          answerRevealed: false,
          point: 100,
        },
        {
          type: "numbers",
          played: false,
          revealed: false,
          question: "On what date was the company founded?",
          point: 200,
          answer: "April 29, 2019",
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Who inspired you to choose your field of study?",
          funfact: 'some famous individuals were listed, like public health official Hans Rosling, or Ironman',
          point: 300,
          answers: [
            {
              revealed: false,
              answer: "teacher / mentor",
              points: 26,
            },
            {
              revealed: false,
              answer: "myself",
              points: 19,
            },
            {
              revealed: false,
              answer: "movie",
              points: 17,
            },
            {
              revealed: false,
              answer: "science",
              points: 12,
            },
            {
              revealed: false,
              answer: "counselor",
              points: 10,
            },
            {
              revealed: false,
              answer: "parent",
              points: 8,
            },
            {
              revealed: false,
              answer: "mushrooms / plants",
              points: 2,
            },
          ],
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What has been the most unexpected part of your Polygence experience?",
          funfact: "smart mentor answer comes from students, except one, some are geniunly surprised that students want to work with them",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "smart student",
              points: 59,
            },
            {
              revealed: false,
              answer: "enjoying teaching",
              points: 23,
            },
            {
              revealed: false,
              answer: "symposium",
              points: 16,
            },
            {
              revealed: false,
              answer: "learning (new) skills",
              points: 15,
            },
            {
              revealed: false,
              answer: "good connection",
              points: 14,
            },
            {
              revealed: false,
              answer: "research is fun",
              points: 10,
            },
            {
              revealed: false,
              answer: "huge interest",
              points: 9,
            },
            {
              revealed: false,
              answer: "smart mentor",
              points: 5,
            },
            {
              revealed: false,
              answer: "dumb student",
              points: 1,
            },
          ],
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Count each color!",
          answer: "5-10 minute mashup",
          point: 500,
          answerRevealed: false,
        },
      ],
    },
    {
      name: "Physics",
      questions: [
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What color do you most associate with the Polygence brand?",
          point: 100,
          answers: [
            {
              revealed: false,
              answer: "blue",
              points: 74,
            },
            {
              revealed: false,
              answer: "teal / turquoise",
              points: 32,
            },
            {
              revealed: false,
              answer: "green",
              points: 21,
            },
            {
              revealed: false,
              answer: "cyan / sea foam green",
              points: 15,
            },
            {
              revealed: false,
              answer: "aquamarine",
              points: 5,
            },
            {
              revealed: false,
              answer: "purple",
              points: 2,
            },
          ],
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Throw and catch as many as you can!",
          answer: "-",
          answerRevealed: false,
          point: 200,
        },        
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How can you travel to the future in real life?",
          answer: "More the gravity, slower the time",
          point: 300,
          answerRevealed: false,
        },
        
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What is the most challenging part of a Polygence project?",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "time management",
              points: 26,
            },
            {
              revealed: false,
              answer: "project feasibility",
              points: 20,
            },
            {
              revealed: false,
              answer: "research topic",
              points: 15,
            },
            {
              revealed: false,
              answer: "finding resources",
              points: 10,
            },
            {
              revealed: false,
              answer: "motivation",
              points: 9,
            },
          ],
        },
        {
          type: "numbers",
          played: false,
          revealed: false,
          question: "What is the weight of an electron?",
          point: 500,
          answer: "6.9 * 10^-32 ?",
          answerRevealed: false,
        },
        
      ],
    },
    {
      name: "Social",
      questions: [
        {
          type: "numbers",
          played: false,
          revealed: false,
          question: "How many chat messages were sent on the platform?",
          answer: "422937",
          answerRevealed: false,
          point: 100,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What are the most common words in Polygence students' applications?",
          point: 200,
          answers: [
            {
              revealed: false,
              answer: "research",
              points: 7555,
            },
            {
              revealed: false,
              answer: "interest",
              points: 4802,
            },
            {
              revealed: false,
              answer: "project",
              points: 3687,
            },
            {
              revealed: false,
              answer: "learn",
              points: 3476,
            },
            {
              revealed: false,
              answer: "help",
              points: 2084,
            },
            {
              revealed: false,
              answer: "different",
              points: 1807,
            },
            {
              revealed: false,
              answer: "people",
              points: 1700,
            },
            {
              revealed: false,
              answer: "paper",
              points: 1563,
            },
            {
              revealed: false,
              answer: "Polygence",
              points: 1087,
            },
          ],
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Fit as many as you can!",
          point: 300,
          answer: "-",
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What is the most annoying thing on the Polygence platform?",
          funfact: 'schedule, nav doubles, you can never please everybody',
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "barriers or requirements",
              points: 34,
            },
            {
              revealed: false,
              answer: "crashes / glitches",
              points: 19,
            },
            {
              revealed: false,
              answer: "not knowing that something exists",
              points: 17,
            },
            {
              revealed: false,
              answer: "refresh",
              points: 15,
            },
            {
              revealed: false,
              answer: "mobile",
              points: 12,
            },
            {
              revealed: false,
              answer: "navigation",
              points: 8,
            },
            {
              revealed: false,
              answer: "scheduling",
              points: 3,
            },
          ],
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "What was the first tweet ever?",
          answer: "just set up my twttr",
          point: 500,
          answerRevealed: false,
        },
      ],
    },
    {
      name: "Culture",
      questions: [
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What are the most popular subjects on applications?",
          point: 100,
          answers: [
            {
              revealed: false,
              answer: "Biology",
              points: 1546,
            },
            {
              revealed: false,
              answer: "Math",
              points: 1396,
            },
            {
              revealed: false,
              answer: "Computer Science",
              points: 1385,
            },
            {
              revealed: false,
              answer: "Engineering",
              points: 1365,
            },
            {
              revealed: false,
              answer: "Physics",
              points: 1350,
            },
            {
              revealed: false,
              answer: "Environmental Science",
              points: 1317,
            },
            {
              revealed: false,
              answer: "Robotics",
              points: 1308,
            },
            {
              revealed: false,
              answer: "Neuroscience",
              points: 1286,
            },
          ],
        },
        {
          type: "numbers",
          played: false,
          revealed: false,
          question: "How many countries do we have students from?",
          answer: "105",
          answerRevealed: false,
          point: 200,
        },    
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "When were plastic bags banned in California?",
          point: 300,
          answer: "2016",
          answerRevealed: false,
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Charades!",
          answer: "Honest Feedback",
          point: 400,
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What are the most common last names on the platform?",
          point: 500,
          answers: [
            {
              revealed: false,
              answer: "Lee",
              points: 254,
            },
            {
              revealed: false,
              answer: "Patel",
              points: 239,
            },
            {
              revealed: false,
              answer: "Kim",
              points: 216,
            },
            {
              revealed: false,
              answer: "Wang",
              points: 214,
            },
            {
              revealed: false,
              answer: "Chen",
              points: 207,
            },
            {
              revealed: false,
              answer: "Li",
              points: 164,
            },
            {
              revealed: false,
              answer: "Nguyen",
              points: 157,
            },
          ],
        },
        
      ],
    },
    {
      name: "Homework",
      questions: [
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Charades!",
          answer: "NPS",
          answerRevealed: false,
          point: 100,
        },
        {
          type: "numbers",
          played: false,
          revealed: false,
          question: "How many assignments have been submitted to the platform?",
          point: 200,
          answer: "26764",
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What is the best thing on the Polygence platform?",
          funfact: 'Some misunderstood, being able to research what you want, schedule, nav doubles, you can never please everybody', 
          point: 300,
          answers: [
            {
              revealed: false,
              answer: "resources / tools",
              points: 57,
            },
            {
              revealed: false,
              answer: "chat",
              points: 28,
            },
            {
              revealed: false,
              answer: "ui / design",
              points: 15,
            },
            {
              revealed: false,
              answer: "integrations",
              points: 14,
            },
            {
              revealed: false,
              answer: "navigation",
              points: 12,
            },
            {
              revealed: false,
              answer: "scheduling",
              points: 8,
            },
          ],
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: `Who said this: "If you judge a fish by it's ability to climb a tree, it will live it's whole life believing that it is stupid."`,
          answer: "Albert Einstein",
          point: 400,
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "What type of assignment do students enjoy the most?",
          point: 500,
          answers: [
            {
              revealed: false,
              answer: "researching",
              points: 61,
            },
            {
              revealed: false,
              answer: "presentation",
              points: 35,
            },
            {
              revealed: false,
              answer: "coding",
              points: 18,
            },
            {
              revealed: false,
              answer: "writing paper",
              points: 16,
            },
            {
              revealed: false,
              answer: "simple",
              points: 9,
            },
            {
              revealed: false,
              answer: "all",
              points: 4,
            },
            {
              revealed: false,
              answer: "mentor matching",
              points: 1,
            },
          ],
        },
        
      ],
    },
  ],
};

export {
  fakeData,
  realData,
  fakeCategories
};
