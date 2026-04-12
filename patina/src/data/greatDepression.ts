import type { Task } from '../types'

export const greatDepressionTasks: Task[] = [
  {
    id: 'gd-1',
    emoji: '🏦',
    title: 'Episode 1 — "The Crowd Outside First National"',
    concept: 'Banking & Emergency Funds',
    scenario: `Tuesday morning. You're unlocking your dress shop when you see it — a mob outside First National Bank two doors down. Screaming. Shoving. Everyone wants their money out RIGHT NOW.\n\nYour bookkeeper Ruth runs up breathless. "Margaret — our accounts are in there. $30. Should we get it out?!"\n\nThe bank manager steps outside, hands raised. "Everything is fine! The bank is stable! Please go home!"\n\nBut the line isn't shrinking. And three people just ran past you clutching cash.`,
    lesson: 'Most modern US bank deposits are insured up to $250,000 by the FDIC — created directly because of this era. Panic withdrawals almost always hurt you more than staying calm. In financial decisions, look for verified, credible information — not just what the loudest voices are saying.',
    choices: [
      {
        label: 'Stay calm — trust the bank, your money is insured, don\'t panic',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: 0,
            consequence: 'The panic was for nothing. First National held. Your $30 sat there safe while everyone else scrambled. Calm, informed decisions almost always beat emotional ones.'
          },
          {
            probability: 0.3,
            moneyDelta: -1,
            consequence: 'The bank wobbled but held. A $1 processing fee for the chaos. Still the smartest move in that crowd. Boring and safe beat exciting and ruined.'
          }
        ]
      },
      {
        label: 'Join the line immediately — get the $30 out before it\'s too late',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -14,
            consequence: 'You got your money. Someone else got it ten minutes later. Never walk home with visible cash during a panic. Fear made you the target.'
          },
          {
            probability: 0.35,
            moneyDelta: -2,
            consequence: 'The bank was fine. You spent four hours in line, missed a day of work, and gained absolutely nothing. Panic has a price even when the disaster doesn\'t happen.'
          }
        ]
      },
      {
        label: 'Send Ruth to investigate while you keep the shop open',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: -10,
            consequence: 'Ruth did her best. The crowd did worse. She came back with $20 and an apology. Delegating a financial decision in a crisis rarely ends well.'
          },
          {
            probability: 0.4,
            moneyDelta: -30,
            consequence: 'The doors shut just as Ruth reached the front. Everything locked inside for weeks. Indecision during a financial crisis can cost you everything you were trying to protect.'
          }
        ]
      }
    ]
  },
  {
    id: 'gd-2',
    emoji: '🍞',
    title: 'Episode 2 — "Eight Dollars"',
    concept: 'Needs vs. Wants + Budgeting',
    scenario: `November 1929. The shop has had three customers all month. You count the tin on your kitchen table.\n\nEight dollars. That's it.\n\nRent is $6 and due Friday. Your kids haven't had a real meal since Sunday. The corner store is a ten minute walk — food costs $3. The bread line is free but an hour away across town.\n\nYour daughter Clara tugs your sleeve. "Mama, I'm hungry."\n\nYou close your eyes and do the math.`,
    lesson: 'Housing is always the first priority — it\'s a need, not a want. When money is tight, protect the roof over your head first, before anything else. Budgeting means ranking your expenses: rent, utilities, food, then everything else. Spending on comfort before security is one of the most common money mistakes.',
    choices: [
      {
        label: 'Walk to the bread line — free food, full $8 safe for rent',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -6,
            consequence: 'An hour each way. Sore feet. But Clara ate and the landlord got his $6. That\'s a win. Protecting your housing is protecting everything else in your life.'
          },
          {
            probability: 0.35,
            moneyDelta: -6,
            consequence: 'They had surplus today. You carried home enough food for two days. Small miracle. Resourcefulness in hard times is a skill that pays dividends forever.'
          }
        ]
      },
      {
        label: 'Buy food at the corner store — $3 spent, only $5 left for $6 rent',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -9,
            consequence: 'The food was good. The eviction notice on Friday was not. Convenience spending when your budget is tight often costs far more than the price tag.'
          },
          {
            probability: 0.35,
            moneyDelta: -8,
            consequence: 'The landlord waited one extra day — but charged a $2 late fee. You paid more for the convenience. Late fees and penalties are silent budget killers.'
          }
        ]
      },
      {
        label: 'Skip food today and pay rent first, figure out food tomorrow',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: -9,
            consequence: 'You kept the apartment. But a hungry child gets sick fast — the doctor cost $3 you didn\'t have. Skipping basic needs to pay bills creates bigger costs down the line.'
          },
          {
            probability: 0.4,
            moneyDelta: -6,
            consequence: 'Rent paid. But the family was too weak to work properly the next day. Some costs don\'t show up in a ledger — but they\'re real.'
          }
        ]
      }
    ]
  },
  {
    id: 'gd-3',
    emoji: '🏠',
    title: 'Episode 3 — "The Offer Next Door"',
    concept: 'Cost Sharing & Written Agreements',
    scenario: `January 1930. You can't afford the storefront alone anymore. The landlord wants $12 a month — you're making $4.\n\nYour neighbor Helen runs a small alterations business out of her apartment. She knocks on your glass door one grey afternoon.\n\n"Margaret. I can't afford my space either. What if we shared yours? Split the rent down the middle — $6 each. I bring my sewing machine, you keep your dresses. We help each other's customers."\n\nIt sounds good. But you built this shop alone. And there's nothing in writing.`,
    lesson: 'Shared living and shared costs — roommates, shared storefronts, split subscriptions — can cut your expenses nearly in half. But even with people you trust, written agreements protect relationships, not just money. The clearer the terms upfront, the less room for resentment later.',
    choices: [
      {
        label: 'Say yes immediately — $6 is half of $12, it\'s the obvious move',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: 5,
            consequence: 'Helen\'s customers started wandering into your side. Then YOUR customers started leaving with her. No agreement meant no resolution. Ambiguity about shared costs ruins relationships fast.'
          },
          {
            probability: 0.4,
            moneyDelta: -6,
            consequence: 'Helen found a better spot and left with no notice. Full rent back on you. Without a written agreement, you had no protection and no warning.'
          }
        ]
      },
      {
        label: 'Say yes but insist on a written agreement first about costs and space',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: 12,
            consequence: 'Clear terms, smooth partnership, both businesses grew. Two businesses, one roof, zero drama. Written agreements don\'t signal distrust — they signal professionalism.'
          },
          {
            probability: 0.3,
            moneyDelta: 8,
            consequence: 'There was a moment of tension in month three. You pulled out the agreement. Tension gone. The paper did in seconds what a conversation couldn\'t.'
          }
        ]
      },
      {
        label: 'Say no — this is your shop and you\'ll find another way',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -12,
            consequence: 'Pride is expensive. $12 a month alone when you\'re making $4 is mathematics with only one ending. Independence has value — but not when it bankrupts you.'
          },
          {
            probability: 0.35,
            moneyDelta: -8,
            consequence: 'You found somewhere cheaper — but your loyal customers didn\'t follow. Starting over cost more than sharing would have. Know when collaboration beats going it alone.'
          }
        ]
      }
    ]
  },
  {
    id: 'gd-4',
    emoji: '💼',
    title: 'Episode 4 — "Two Ways to Survive"',
    concept: 'Guaranteed vs. Speculative Income',
    scenario: `March 1932. The shop is barely breathing. Two opportunities land on the same day.\n\nA local factory is hiring people to sew uniforms — guaranteed $3 a day, starts tomorrow, no creativity, just work.\n\nYour friend Dora has a wild idea. "Margaret, let's make and sell handmade scarves at the market! We could make $10 each if it goes well!" Startup cost — $2 for materials. No guarantee anyone buys.\n\nYou have $9 left. Rent is in two weeks.`,
    lesson: 'When your financial foundation is shaky, stability beats potential. A guaranteed income, even a small one, is almost always more reliable than a speculative one. Build the floor before you reach for the ceiling. This is why financial advisors say to build an emergency fund before making risky investments.',
    choices: [
      {
        label: 'Take the factory job — $3 a day, guaranteed, safe',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: 18,
            consequence: 'Not glamorous. Not creative. But $18 at the end of the week felt like armor. When your back is against the wall, certainty beats potential every time.'
          },
          {
            probability: 0.35,
            moneyDelta: 22,
            consequence: 'They needed extra hands on Friday. You stayed late. Overtime pay felt like Christmas. Reliable work often provides unexpected upside too.'
          }
        ]
      },
      {
        label: 'Try the scarves with Dora — potential $10, but could lose $2 with nothing',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -2,
            consequence: 'Dora\'s enthusiasm was real. The customers were not. Nobody had money to buy scarves in 1932. Market research matters — just because you can make something doesn\'t mean people will buy it.'
          },
          {
            probability: 0.35,
            moneyDelta: 0,
            consequence: 'Two scarves. Two sales. Broke even. Two weeks of work for absolutely zero gain. Breaking even isn\'t winning when rent is due.'
          }
        ]
      },
      {
        label: 'Do both — mornings at factory, evenings making scarves',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.55,
            moneyDelta: 10,
            consequence: 'You tried to do everything. You did nothing well. The factory noticed. Dora noticed. You noticed. Spreading yourself too thin is its own kind of poverty.'
          },
          {
            probability: 0.45,
            moneyDelta: 8,
            consequence: 'Burnout meant missing two factory days. You lost guaranteed income chasing speculative income. Know your limits before you overcommit.'
          }
        ]
      }
    ]
  },
  {
    id: 'gd-5',
    emoji: '🌅',
    title: 'Episode 5 — "1933 — A Glimmer"',
    concept: 'Diversification & Banking Safety',
    scenario: `Roosevelt is on the radio every night now. The New Deal. Things are slowly, carefully, cautiously changing.\n\nYou have $15 saved — the most you've had in three years. Two people approach you in the same week.\n\nA businessman named Gerald offers you stock in his recovering textile company. "Ground floor, Margaret. This is how you rebuild."\n\nThen a government official sets up a table on your street — "New Federal Deposit Insurance. Your savings protected up to $2,500. Guaranteed by the US government."\n\nGerald catches your eye and smirks. "Government banks are for people who are afraid to grow."`,
    lesson: 'The FDIC — Federal Deposit Insurance Corporation — was literally born in this exact moment in history and still protects your money today up to $250,000. Diversification exists because no single investment is guaranteed. Putting all your money into one stock, one company, or one opportunity — even a promising one — is gambling, not investing.',
    choices: [
      {
        label: 'Put $15 in Gerald\'s stock — high potential, real risk',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -15,
            consequence: 'Gerald believed in his company. The market didn\'t agree. Your $15 disappeared with it. Even promising investments fail — never put in more than you can afford to lose.'
          },
          {
            probability: 0.35,
            moneyDelta: 0,
            consequence: 'You got your money back eventually — eight stressful months later. Zero growth, maximum anxiety. Getting your money back isn\'t a win when inflation made it worth less.'
          }
        ]
      },
      {
        label: 'Put $15 in the new federally insured bank — safe, protected, modest growth',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: 3,
            consequence: 'Boring. Safe. Growing. Three dollars of interest confirmed your $15 was never in danger. The FDIC still exists today — knowing your money is protected keeps you calm when markets panic.'
          },
          {
            probability: 0.3,
            moneyDelta: 5,
            consequence: 'Roosevelt\'s programs pushed rates up slightly. Your boring choice quietly outperformed half of Chicago. Sometimes the safest move is also the smartest one.'
          }
        ]
      },
      {
        label: 'Split it — $7.50 in each, diversify the risk',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: -4,
            consequence: 'Half safe, half gone. Diversification is smart — but diversifying into a bad investment still loses money. Not all diversification is equal.'
          },
          {
            probability: 0.4,
            moneyDelta: 2,
            consequence: 'Stock broke even, bank grew slightly. You underperformed the full bank option. Cautious and smart aren\'t always the same thing.'
          }
        ]
      }
    ]
  }
]
