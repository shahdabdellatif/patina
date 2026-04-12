import type { Task } from '../types'

export const goldRushTasks: Task[] = [
  {
    id: 'gr-1',
    emoji: '🗺️',
    title: 'Episode 1 — "The Road Out"',
    concept: 'Opportunity Cost',
    scenario: `The farm is dying. Third bad harvest in a row. Your mother's medicine costs more than you made all summer. Then your neighbor Hank bursts through your door, eyes wild.\n\n"Elias! They found GOLD in California! I'm leaving tomorrow — ship out of New York, $40. You coming?!"\n\nYou check your savings tin. $50. Everything you have in the world. The ship is fast but nearly wipes you out. The overland trail takes six months but costs only $5. The Panama route is $25 and three months.\n\nHank is already packing. Everyone is rushing. But your gut says something different.`,
    lesson: 'FOMO — Fear Of Missing Out — makes people make expensive impulsive decisions. The person who stays calm and planned almost always comes out ahead. Choosing the affordable option over the exciting one — like buying a used car instead of financing a new one — is how real wealth gets built.',
    choices: [
      {
        label: 'Rush to book the ship with Hank — $40, arrive together, nearly broke',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: -40,
            consequence: 'Ship was overcrowded and delayed. Arrived broke and exhausted. You spent everything just getting there. California wasn\'t what Hank promised.'
          },
          {
            probability: 0.3,
            moneyDelta: -45,
            consequence: 'Ship was fast but you got pick-pocketed on board. Hank made it fine. You lost even more than the ticket.'
          }
        ]
      },
      {
        label: 'Take the overland trail alone — $5, slow, but arrive with $45 still in pocket',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -5,
            consequence: 'Six hard months. But you stepped off that trail with $45 and your dignity. Keeping up with others financially is one of the biggest traps in real life.'
          },
          {
            probability: 0.35,
            moneyDelta: -3,
            consequence: 'A kind stranger split meals with you the whole way. You saved even more than expected. Small smart decisions compound over time.'
          }
        ]
      },
      {
        label: 'Take the Panama route — $25, middle ground, arrive with $25 left',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: -30,
            consequence: 'Fast but expensive and you caught a fever in Panama. The shortcut cost you $25 AND a week sick in a foreign country.'
          },
          {
            probability: 0.4,
            moneyDelta: -25,
            consequence: 'You arrived faster — but with barely enough to get started. A compromise that felt safe left money on the table.'
          }
        ]
      }
    ]
  },
  {
    id: 'gr-2',
    emoji: '⛏️',
    title: 'Episode 2 — "The Price of Everything"',
    concept: 'Supply & Demand',
    scenario: `You made it. San Francisco is nothing like you imagined — loud, crowded, and everyone is desperate. You find the supply store and your jaw drops.\n\nA pickaxe — $15. Last year that cost $2.\n\nThe merchant shrugs. "Supply and demand, friend. Everyone needs one. You want it or not?"\n\nA stranger next to you leans over quietly. "I'll split one with you. $7.50 each, we share it in shifts."\n\nYou look at the line behind you. Twenty miners, all about to pay $15 without blinking.`,
    lesson: 'When everyone wants something, sellers raise prices — this is supply and demand. In real life, always compare prices before buying. Sharing resources — streaming accounts, bulk groceries, tools — is one of the easiest ways to cut costs without cutting quality.',
    choices: [
      {
        label: 'Pay the $15 alone — you need it now, no time to negotiate',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -15,
            consequence: 'The pickaxe worked. But $15 for a tool that cost $2 last year stung every single day. You gave in to demand pricing — the same trap as buying sneakers on launch day.'
          },
          {
            probability: 0.35,
            moneyDelta: -15,
            consequence: '$15 and it barely cuts rock. You got played twice. Always inspect what you\'re buying before handing over full price.'
          }
        ]
      },
      {
        label: 'Split it with the stranger — $7.50 each, share shifts, save money',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: -8,
            consequence: 'The stranger was honest. You both worked the river and split everything fairly. Sharing resources — tools, subscriptions, costs — is a power move most people overlook.'
          },
          {
            probability: 0.3,
            moneyDelta: -8,
            consequence: 'He vanished after day two — but you kept the pickaxe. You ended up with the whole tool for half the price. Sometimes the smart move gets even smarter.'
          }
        ]
      },
      {
        label: 'Walk away and try panning with your hands for free',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: -15,
            consequence: 'Bare hands in icy river water for three days. Nothing. You bought the pickaxe anyway, now three days behind everyone else. Free isn\'t always cheaper.'
          },
          {
            probability: 0.4,
            moneyDelta: -12,
            consequence: 'You found a tiny fleck — barely covered half the pickaxe cost. Still behind everyone else. The cost of delay is real even when it\'s invisible.'
          }
        ]
      }
    ]
  },
  {
    id: 'gr-3',
    emoji: '🏞️',
    title: 'Episode 3 — "The River Fork"',
    concept: 'Risk vs. Reward',
    scenario: `You reach the American River. Two spots are open.\n\nThe downstream spot is crowded — six miners already working it, but you can see gold flecks in the water. Safe but small pickings.\n\nUpstream is empty. Dark water, unknown ground. Could be nothing. Could be everything.\n\nOld Pete, a grizzled miner who's been here since January, spits on the ground and looks at you. "Downstream is safe, kid. But safe don't make nobody rich."\n\nYou look upstream. Your heart is pounding.`,
    lesson: 'Higher risk can mean higher reward — this is exactly how investing works. A savings account is safe but slow. Smart investments grow faster but carry risk. Playing it too safe has its own cost — called opportunity cost. The key word is calculated, not reckless.',
    choices: [
      {
        label: 'Go upstream — high risk, potentially huge reward, completely unknown',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: 60,
            consequence: 'The upstream spot was everything Old Pete hinted at. Nobody had touched it. You struck real gold. Calculated risk is the engine of wealth.'
          },
          {
            probability: 0.4,
            moneyDelta: 35,
            consequence: 'Not the motherlode. But it was yours alone — no sharing, no crowding, no compromise. Even modest returns beat splitting a crowded claim.'
          }
        ]
      },
      {
        label: 'Join the downstream crowd — safer, smaller share, guaranteed something',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: 15,
            consequence: 'Eight miners working the same stretch. You got one eighth of everything. Too many people chasing the same safe thing leaves everyone with less.'
          },
          {
            probability: 0.35,
            moneyDelta: 8,
            consequence: 'A fight broke out over boundaries. Two days lost. Barely anything to show for it. Crowded opportunities breed competition that hurts everyone.'
          }
        ]
      },
      {
        label: 'Ask Old Pete to partner up and split whatever you find equally',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.55,
            moneyDelta: 20,
            consequence: 'Pete knew the river but couldn\'t work fast. 50% of slow is still slow. A partnership is only as strong as both partners\' ability to contribute.'
          },
          {
            probability: 0.45,
            moneyDelta: 12,
            consequence: 'Pete\'s definition of 50/50 turned out to be different from yours. Always define terms before agreeing — even with someone you trust.'
          }
        ]
      }
    ]
  },
  {
    id: 'gr-4',
    emoji: '🥇',
    title: 'Episode 4 — "Gold in Your Hand"',
    concept: 'Herd Mentality',
    scenario: `You found something. A real nugget — not huge, but real. Your hands are shaking.\n\nA merchant offers you $45 for it on the spot. But the three miners camped next to you all shake their heads.\n\n"Don't sell yet," says the loudest one, Thomas. "Prices are going up. We're all holding. Trust me."\n\nEveryone around you is holding. The mood is contagious. What if Thomas is right?\n\nBut you remember why you came here. Your mother's medicine. The farm debt.`,
    lesson: 'Herd mentality in finance is dangerous — it caused the 2008 crash, the crypto bubble, and the GameStop frenzy. The people who buy when everyone is selling, and sell when everyone is buying, are usually the ones who win. A guaranteed good outcome beats a speculative great one. Greed is the most expensive emotion in finance.',
    choices: [
      {
        label: 'Sell now for $45 — guaranteed, in your hand today',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: 45,
            consequence: 'Thomas held. Prices crashed to $28. You walked away with $45 and zero regrets. Taking a guaranteed gain beats gambling on a higher price later.'
          },
          {
            probability: 0.35,
            moneyDelta: 45,
            consequence: 'Prices went up a little after you sold. But $45 guaranteed beat the anxiety of waiting. Good enough is often better than perfect.'
          }
        ]
      },
      {
        label: 'Hold like Thomas and the others — wait for the price to climb',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: 20,
            consequence: 'Thomas was wrong. The market flooded with gold and prices tanked. You sold late for $20. Just because everyone is doing something doesn\'t make it smart.'
          },
          {
            probability: 0.3,
            moneyDelta: 30,
            consequence: 'Prices barely moved. You got $30 — less than the $45 you could\'ve had weeks ago. Waiting cost you real money even when nothing dramatic happened.'
          }
        ]
      },
      {
        label: 'Sell half now, hold the other half as a compromise',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: 28,
            consequence: 'Half in hand was smart. The other half — not so much. Prices on the remainder dropped hard. A compromise that feels safe can still cost you significantly.'
          },
          {
            probability: 0.4,
            moneyDelta: 35,
            consequence: 'Both halves underperformed what selling everything early would have gotten. A compromise that felt balanced left money on the table either way.'
          }
        ]
      }
    ]
  },
  {
    id: 'gr-5',
    emoji: '🤝',
    title: 'Episode 5 — "The Deal"',
    concept: 'Contracts & Negotiation',
    scenario: `Word travels fast in the goldfields. A smooth-talking miner named Victor finds you at camp.\n\n"Elias. I've heard you've got a good eye for gold. I've got the cart, the tools, the contacts. Partner with me — you do the mining, I handle the selling. You get 40%, I get 60%."\n\nHe extends his hand for a shake.\n\nSomething feels off. You work just as hard. Why 40%? And there's nothing in writing.\n\nYour tentmate whispers behind you — "I've seen Victor do this before. Get it in writing or walk away."`,
    lesson: 'Always negotiate your worth — whether it\'s a salary, a freelance rate, or a business deal. Never accept the first offer without questioning it. And always get important agreements in writing — leases, loans to friends, freelance work, business partnerships. A verbal agreement is almost impossible to prove.',
    choices: [
      {
        label: 'Shake hands — 40% of something beats 100% of nothing',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.65,
            moneyDelta: -20,
            consequence: 'Victor\'s accounting was creative. You worked hard and watched your share shrink every week. Accepting unfair terms without negotiating almost always ends badly.'
          },
          {
            probability: 0.35,
            moneyDelta: -10,
            consequence: 'The deal was technically honored but Victor picked the worst mining spots. 40% of very little is still very little. Know your worth before you sign anything.'
          }
        ]
      },
      {
        label: 'Counter-offer 50/50 and ask for a written agreement',
        isCorrect: true,
        outcomes: [
          {
            probability: 0.7,
            moneyDelta: 35,
            consequence: 'Victor grumbled but signed. The written agreement kept everything honest. Most people never negotiate — the ones who do almost always win.'
          },
          {
            probability: 0.3,
            moneyDelta: 20,
            consequence: 'The gold wasn\'t flowing as Victor promised. But 50% of honest beats 40% of manipulated any day. Written terms protected you when things got complicated.'
          }
        ]
      },
      {
        label: 'Walk away from Victor entirely and stay independent',
        isCorrect: false,
        outcomes: [
          {
            probability: 0.6,
            moneyDelta: 10,
            consequence: 'Independence felt good. The lack of a cart and buyers felt worse. You left a lot of gold in the ground. Knowing when to collaborate is as important as knowing when to say no.'
          },
          {
            probability: 0.4,
            moneyDelta: 5,
            consequence: 'On your own terms — but those terms were hard. Without tools and contacts, you scraped by. Walking away from a bad deal is smart. Finding a better one is smarter.'
          }
        ]
      }
    ]
  }
]
