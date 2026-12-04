// Wakubet articles: newest first. body is a list of paragraphs.

const ARTICLES = [
  {title:"How to read betting odds without getting confused", cat:"Beginner guide", img:"images/articles/odds.webp", date:"2026-10-01", mins:5,
   excerpt:"Decimal odds tell you exactly what you get back. Here is how to turn any number into a probability in seconds.",
   body:["Decimal odds show the total amount you get back for every 1 shilling staked, including your stake. Odds of 2.00 on a TSh 1,000 bet return TSh 2,000: your TSh 1,000 back plus TSh 1,000 profit.",
         "To see how likely the bookmaker thinks something is, divide 1 by the odds. Odds of 2.00 mean 50%. Odds of 1.25 mean 80%. Odds of 4.00 mean 25%.",
         "This is the key habit: before every bet, ask whether you think the real chance is higher than the bookmaker's number. If it is not, skip the bet."]},
  {title:"Bankroll management: the rule that keeps you in the game", cat:"Money", img:"images/articles/bankroll.webp", date:"2026-09-24", mins:4,
   excerpt:"Even good tipsters lose runs of bets. Staking a fixed small share of your budget is how you survive them.",
   body:["Decide on a monthly betting budget you can afford to lose completely. That is your bankroll.",
         "Stake the same small amount on each tip, usually 1% to 3% of the bankroll. With a TSh 100,000 bankroll, that is TSh 1,000 to TSh 3,000 per bet.",
         "Never increase stakes to win back losses. Losing streaks happen to everyone, and chasing them is the fastest way to empty an account."]},
  {title:"Why big accumulators usually lose", cat:"Strategy", img:"images/articles/accumulators.webp", date:"2026-09-15", mins:3,
   excerpt:"Each extra leg multiplies the odds, and it also multiplies the bookmaker's edge.",
   body:["An accumulator only pays if every selection wins. Five picks that each win 70% of the time land together only about 17% of the time.",
         "Bookmakers build a small margin into every price. In an accumulator those margins stack, so the bigger the slip, the worse the value.",
         "Use short accumulators of two or three strong picks, and treat long ones as entertainment with small stakes."]},
  {title:"Over/Under goals explained", cat:"Markets", img:"images/articles/over-under.webp", date:"2026-09-05", mins:3,
   excerpt:"You don't need to pick a winner. You just need to know if the match will be open or tight.",
   body:["Over 2.5 goals wins if the match has three or more goals. Under 2.5 wins with two or fewer.",
         "Look at both teams' recent scoring and conceding, injuries to strikers or defenders, and the stakes of the game. Derbies and title deciders are often tighter than expected."]}
];
