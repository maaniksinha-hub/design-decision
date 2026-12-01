const lessons = {
  show: { g: 'Greever · Ch. 1, preview text', design: 'Say what problem your design solves. Show what people can do with it and where they get stuck.', law: 'Greene · Law 9', power: 'Showing what happens can be more convincing than arguing about it.' },
  interests: { g: 'Greever · Ch. 2, chapter topic', design: 'Find out how the other person sees the problem and what they need to get done.', law: 'Greene · Law 13', power: 'When you ask for help, show how the work helps the other person too.' },
  context: { g: 'Greever · Ch. 3, chapter topic', design: 'Before you show the design, explain why you’re meeting and think about what people might ask.', law: 'Greene · Law 35', power: 'Ask when people have what they need to decide and time to act.' },
  listen: { g: 'Greever · Ch. 4, chapter topic', design: 'Ask what problem the suggested change would solve. Check that you understood the answer.', law: 'Greene · Law 43', power: 'People push back for reasons that matter to them. If you force them to agree, they may work against the plan later.' },
  options: { g: 'Greever · Chs. 6–7, chapter topics', design: 'Answer the actual concern. Explain what the design does, what you learned, or what the team can build.', law: 'Greene · Law 31', power: 'How you present the choices shapes what people pick. Offer real choices and say what each one costs.' },
  allies: { g: 'Greever · Ch. 3, chapter topic', design: 'Talk to people before the review. They can tell you what might go wrong and help you fix it.', law: 'Greene · Law 18', power: 'If you work alone, you miss what others know and the help they can give.' },
  close: { g: 'Greever · Chs. 8–9, chapter topics', design: 'Agree on what will happen next. Write it down and share it after the meeting.', law: 'Greene · Law 29', power: 'Think past the first yes. Plan for what might go wrong and when you’ll stop.' },
  trust: { g: 'Greever · Ch. 10, chapter topic', design: 'People learn to trust you over time. Change your recommendation when you learn something new.', law: 'Greene · Law 5', power: 'People remember how you acted before. A quick win today can cost you their trust tomorrow.' },
  phase: { g: 'Greever · Chs. 9–10, chapter topics', design: 'After a change, check how it went and tell people what comes next.', law: 'Greene · Law 45', power: 'People may want change and still find it hard to handle too many changes at once.' },
  focus: { g: 'Greever · Ch. 7, chapter topic', design: 'Say what the design can improve and what the team can do with the time and money it has.', law: 'Greene · Law 23', power: 'Put limited time and money where they can do the most good.' }
};

const measures = [
  { name: 'Helps users', label: 'How well the design works for people', color: 'mint' },
  { name: 'Trust', label: 'How much people trust your choices', color: 'amber' },
  { name: 'Ready to build', label: 'How ready the team is to do the work', color: 'rose' }
];

const roles = [
  {
    id: 'designer', name: 'Designer', difficulty: 'Easy', case: 'The Save Button',
    brief: 'You design a settings screen. Your lead wants to hide Save in a menu. People are already losing their changes.',
    mandate: 'Get a yes to test a visible Save button. Find out if people can tell when their changes are saved.',
    mode: 'Guided practice', rule: 'Get a hint before each choice. See what other choices would have done at the end.',
    initial: [52, 52, 55], thresholds: [64, 60, 60],
    scenes: [
      { title: 'Show the problem', actor: 'Leah · Design Lead', line: 'Could we put Save in the three-dot menu? This screen feels crowded.',
        context: 'Two people left the screen thinking their changes were saved. You have a recording and two sketches.',
        pair: 'show', hint: 'What could Leah see for herself in 30 seconds?',
        combined: 'Show where people got stuck. Then try both sketches. Leah can see what a cleaner screen might cost users.',
        transfer: 'At your next design review, show where someone got stuck and how your design helps.',
        options: [
          ['Show where saving failed. Then try the same task on both sketches.', 'Leah sees why people were confused and agrees to try a button they can see.', [9, 6, 1], 'demo'],
          ['Explain why Save buttons usually sit at the bottom.', 'Leah follows your reasoning. She still wants to try the menu.', [2, 1, 1]],
          ['Put Save in the menu and see what people think.', 'The review moves on. The next tester leaves without finding Save.', [-7, 3, 4]]
        ] },
      { title: 'Ask what matters', actor: 'Leah · Design Lead', line: 'People still have to scroll to reach Save. And the button takes up a lot of room.',
        context: 'Leah is looking at a small phone. The form is long.',
        pair: 'listen', hint: 'Ask Leah what bothers her most.',
        combined: 'Ask what matters most: the size of the button or how hard it is to reach. A small button that stays on screen may solve both.',
        transfer: 'Before changing a design, ask, “Which part is getting in your way?”',
        options: [
          ['Keep Save at the bottom and show the recording again.', 'The recording shows why Save should be visible. Leah still has to scroll to reach it.', [3, -3, 0]],
          ['Ask what bothers Leah most. Then sketch a button that stays on screen.', 'Leah says the long scroll is the problem. You sketch a button users can reach at any time.', [7, 6, 0], 'reach'],
          ['Try saving automatically so the button can go away.', 'Users could skip the button. Noah still needs to work out what happens when saving fails.', [4, 2, -5]]
        ] },
      { title: 'Give two real options', actor: 'Noah · Frontend Engineer', line: 'I have half a day. What are we trying out?',
        context: 'Noah can help make a clickable sketch today. Automatic saving needs more work.',
        callback: { reach: 'The button you just drew gives Noah something small to try.' },
        pair: 'options', hint: 'Find two options Noah can test in half a day.',
        combined: 'Pick two button locations the team can try today. See which is easier to find. Test whether changes really save in a working app.',
        transfer: 'Show two designs and say what both need to help people do.',
        options: [
          ['Add the button to the live app now and learn from real use.', 'Noah can build it. The team has no time to check that keyboard users can reach it.', [3, 1, -4]],
          ['Leave the screen as it is and wait for more reports.', 'It costs no build time. You still don’t know where Save should go.', [-3, 0, 5]],
          ['Try two places for Save in a sketch. Ask Noah what real saving would take.', 'Noah can help today. You can see where people find Save and plan a separate test for whether it works.', [5, 3, 8], 'test']
        ] },
      { title: 'Agree on what happens next', actor: 'Leah · Design Lead', line: 'Sounds good. Are we done?',
        context: 'Someone needs to run the test. Noah needs to check what the team can build.',
        callback: { test: 'The team agreed to try two options. A short note can help everyone get started.' },
        pair: 'close', hint: 'Who will do each task, and when should they report back?',
        combined: 'Ask who will run the test, what a good result looks like, and when you’ll talk again. Write it down so everyone acts on the same plan.',
        transfer: 'Send a short recap with the decision, who will do the work, and when you’ll check in.',
        options: [
          ['Send a recap with who does what, what to test, and when to meet on Friday.', 'Leah confirms the plan. Noah knows when to share what the team can build.', [4, 5, 7]],
          ['Send the sketches and ask for more comments.', 'People keep talking about where Save should go. Nobody starts the test.', [0, 2, -3]],
          ['Mark the design approved and send it to the build team.', 'The handoff is quick. People disagree about what they approved.', [-3, -4, 4]]
        ] }
    ]
  },
  {
    id: 'senior', name: 'Senior Designer', difficulty: 'Medium', case: 'The Checkout Deadline',
    brief: 'You design what happens when checkout fails. Growth wants to ship this week. Shoppers are trying to pay twice because the error is unclear.',
    mandate: 'Help shoppers finish paying safely. Agree on a release you can undo and a way to count how many people finish checkout.',
    mode: 'Pick your evidence', rule: 'Bring two notes. Each can help with a different question. Pick the ones you think you’ll need.',
    initial: [50, 48, 49], thresholds: [67, 62, 65],
    prep: { choose: 2, heading: 'Pick two notes to bring.', items: [
      ['clips', 'Clips of failed payments', 'Three shoppers try again without knowing if they already paid.'],
      ['rollout', 'Release and undo plan', 'You can undo the change on the web right away. Older apps need a different plan.'],
      ['funnel', 'Today’s checkout numbers', 'More shoppers leave at the payment step. The data skips what happens after a payment fails.']
    ] },
    scenes: [
      { title: 'Show what Growth gains', actor: 'Priya · Growth Lead', line: 'Show me how this helps more people finish checkout. Then I can give you a spot this week.',
        context: 'Priya’s team is judged on how many people finish checkout. She wants a decision today.',
        pair: 'interests',
        combined: 'Show where payments fail and agree to count how many shoppers finish after a failure. Priya gains a number she can use. You stay honest about what you know today.',
        transfer: 'Ask a teammate what result they need. Find one result that matters to both of you.',
        options: [
          ['Show where people get stuck. Offer to count who finishes after a failed payment.', 'Priya sees how this could help more people buy. She asks what you count today.', [7, 5, 1], 'framed', 'funnel', [2, 3, 0]],
          ['Say that checkout needs to be easier from start to finish.', 'Priya agrees. She saves the release spot for work she can measure.', [3, -4, 0]],
          ['Offer to release this week and check failed payments later.', 'Priya saves the spot. Nobody has agreed how to tell if the fix helps.', [-6, 5, 7]]
        ] },
      { title: 'Stop a second charge', actor: 'Arjun · Payments Engineer', line: 'If we say “try again” too soon, we could charge someone twice.',
        context: 'Sometimes the payment system needs a few seconds to tell you what happened.',
        callback: { framed: 'You agreed to count who finishes after a failed payment. Now you can ask what it takes to do that safely.' },
        pair: 'show',
        combined: 'Show when the screen asks someone to pay again too soon. Work with Arjun on one message for a payment still in progress and another for one that was declined.',
        transfer: 'Show the moment a user gets stuck before you argue about how to fix it.',
        options: [
          ['Hide Retry for every error until the payment system changes.', 'Fewer people try twice. Shoppers whose payment was declined have no clear next step.', [-2, 2, 4]],
          ['Show the failed payment. Make separate screens for waiting and for a declined payment.', 'Arjun says what the screen can know for sure. Shoppers get a clear next step in both cases.', [11, 2, 3], 'safe', 'clips', [3, 2, 0]],
          ['Keep Retry and add a warning below it.', 'The warning is quick to add. Shoppers still can’t tell whether to wait or try again.', [-8, -3, 6]]
        ] },
      { title: 'Choose how to release', actor: 'Priya · Growth Lead', line: 'I need results this week. What do you want to release?',
        context: 'The website is easy to switch back and has enough shoppers for a first check. The app reaches more people.',
        callback: { safe: 'You agreed on what shoppers will see for each payment result. You can explain which screens will go live.' },
        pair: 'options',
        combined: 'Compare releasing on the web now with waiting to release both. Use the same test for both plans. Explain when the app can join and how each team can undo its changes.',
        transfer: 'Bring two real release plans. Say what could go wrong with each and which you’d choose.',
        options: [
          ['Offer the web alone or both the web and app. Promise both are easy to undo.', 'People pick both. After the meeting, Arjun points out that old app versions can’t switch back easily.', [-4, -7, 2], 'overreach'],
          ['Wait a week on both so you can collect more data.', 'You get more time to learn. Priya gives this week’s spot to another team.', [4, -2, 3]],
          ['Start on the web. Say what needs to happen before the app joins.', 'Priya keeps the web spot. Arjun can plan how to switch back and when to check the app.', [4, 4, 9], 'staged', 'rollout', [0, 2, 4]]
        ] },
      { title: 'Say what you know', actor: 'Arjun · Payments Engineer', line: 'The practice run went well. Can I tell the bosses more people will finish checkout?',
        context: 'You tested whether payments were safe. You didn’t count how many shoppers finished checkout.',
        pair: 'trust',
        combined: 'Say what you tested and when you’ll have the next answer. That gives Priya something true to share and gives the team a reason to trust you next time.',
        transfer: 'In your next update, try “We saw this. We expect this. We’ll check it on Friday.”',
        options: [
          ['Share the safety result and give a date for the checkout numbers.', 'Leaders know what worked and when they’ll learn more. Priya keeps the release spot.', [4, 8, 6]],
          ['Predict a small rise in sales without saying how unsure you are.', 'The update spreads fast. Priya thinks the estimate came from a test.', [-1, -8, 4]],
          ['Send the practice-run report and leave people to read it.', 'People can see the facts. They still don’t know which decision the test can help them make.', [1, 0, -2]]
        ] }
    ]
  },
  {
    id: 'lead', name: 'Lead Designer', difficulty: 'Hard', case: 'The Shared Pattern',
    brief: 'Three teams are building different menus. Your job is to help them use one design. Find someone who can help before the planning meeting.',
    mandate: 'Help the teams switch to a shared menu they can build and people can use with a keyboard.',
    mode: 'Find an ally', rule: 'Meet one person before the review. Their help can give you a head start and make one choice stronger later.',
    initial: [47, 43, 45], thresholds: [68, 67, 64],
    prep: { choose: 1, heading: 'Who do you meet first?', items: [
      ['system', 'Mina · Design Systems', 'Can check keyboard access and help one team switch.', [4, 2, 0]],
      ['product', 'Jon · Product Director', 'Can set aside time for the mobile team.', [0, 5, 1]],
      ['support', 'Elsie · Support Lead', 'Can share what users complain about and suggest a team to test the menu.', [3, 3, 0]]
    ] },
    scenes: [
      { title: 'Find people who can help', actor: 'Jon · Product Director', line: 'Why should my team spend a week fixing a problem another team made?',
        context: 'Mobile gets most of the complaints about finding things. Design Systems owns the shared menus.',
        pair: 'allies',
        combined: 'Bring Mobile and Design Systems together while the plan can still change. Mobile knows where users struggle. Systems can help fix it.',
        transfer: 'Before a meeting, ask who sees the problem every day and who can help fix it. Talk to both.',
        options: [
          ['Ask Jon to make all teams switch before they can discuss it.', 'You get time on the plan. Two teams quietly drop the work from their own plans.', [4, -7, 4]],
          ['Ask Mobile and Systems to test one shared menu together.', 'Both teams see a reason to help. They offer to try it together and check the results.', [5, 10, 4], 'coalition', 'support', [1, 4, 1]],
          ['Finish the menu first. Then let teams decide whether to join.', 'The meeting stays friendly. By the time teams see the menu, their plans are set.', [2, 3, -4]]
        ] },
      { title: 'Start small', actor: 'Mina · Design Systems', line: 'The shared menu works, but one team has a version of its own.',
        context: 'If you replace that menu today, some people lose keyboard access. Keeping every old feature could delay the test.',
        callback: { coalition: 'Mobile and Systems agreed to try the menu together. You can now propose a smaller switch.' },
        pair: 'phase',
        combined: 'Try the shared menu with one team. Keep the old version where people still need it. Agree who will review it and when.',
        transfer: 'When you make a temporary exception, write down who owns it, why it exists, and when it can end.',
        options: [
          ['Try the shared menu and keep the keyboard-friendly version where it’s needed.', 'Mina can check keyboard access before more teams switch. The other team knows when to check again.', [10, 5, 3], 'exception', 'system', [2, 2, 3]],
          ['Wait until the shared menu can do everything the old ones did.', 'The new menu covers more cases. Teams lose the chance to try a small test now.', [6, 1, -6]],
          ['Make everyone switch. Fix the keyboard problem after release.', 'The plan looks simpler. Some people can no longer use the menus with a keyboard.', [-11, -3, 5]]
        ] },
      { title: 'Share the work and credit', actor: 'Rae · Team Design Lead', line: 'It sounds like your team gets the credit and mine does the work.',
        context: 'Rae’s team has spent months improving its menu. Its changes could help everyone.',
        pair: 'listen',
        combined: 'Ask if Rae is worried about credit, time, or who gets to decide. Give the team a real voice in the work and name what it contributed.',
        transfer: 'Ask, “What part of this decision should your team own?” Write down the answer.',
        options: [
          ['Offer Rae top credit if the team agrees by Friday.', 'Rae wants a say in what goes live. The team still has no time to switch.', [1, -6, 2]],
          ['Invite Rae’s team to review the test and decide if its own switch went well.', 'Rae can share what the team learned and help choose how to judge the test.', [4, 10, 4], 'coowner', 'product', [0, 1, 4]],
          ['Let Rae’s team keep its own menu for good.', 'Rae keeps control. Users still have to learn different menus, and teams don’t learn from each other.', [-6, 5, -4]]
        ] },
      { title: 'Decide when to switch', actor: 'Jon · Product Director', line: 'Who says the next team can start? What would make us wait?',
        context: 'The first team can start now. The next team still needs time and a keyboard test.',
        callback: { exception: 'You’ve agreed where to keep the old menu. You can now say what to test before that team switches.' },
        pair: 'close',
        combined: 'Write who runs the first test and who decides on the next team. Say what you’ll do if keyboard users get stuck or the team runs out of time.',
        transfer: 'End a release meeting by naming one result that would make you pause.',
        options: [
          ['Set dates for all three teams while the bosses agree.', 'The dates go out. Nobody knows who can pause the work if people are needed elsewhere.', [1, -6, 6]],
          ['Ask each team to make its own plan and compare the plans next month.', 'Teams have room to plan. They have no shared rule for when the next team can start.', [2, 1, -4]],
          ['Name who runs the test. Check keyboard access and team time before anyone else switches.', 'The first team can start. Everyone knows what to check and who makes the next call.', [6, 7, 9], 'gate']
        ] }
    ]
  },
  {
    id: 'leader', name: 'Design Leader', difficulty: 'Super Hard', case: 'Two Projects, One Budget',
    brief: 'You lead Product Design. A budget cut puts two projects at risk: a promised sign-up redesign and a fix for people who can’t set up an account.',
    mandate: 'Get the leaders to fund a plan. Fix account access, be clear about what customers can expect, and leave teams enough time to do the work.',
    mode: 'Spend your time wisely', rule: 'You have six time points for the whole case. Meet all three goals, get a plan funded, and require the access fix before launch. Read the lessons after your last choice.',
    capacity: 6, initial: [49, 47, 47], thresholds: [73, 72, 69],
    scenes: [
      { title: 'Choose what gets funded', actor: 'Helena · Finance Chief', line: 'We can give both teams half of what they need, or make one promise we can keep.',
        context: 'Some people can’t set up an account with tools like screen readers. Sales already showed a new sign-up design to a big customer.',
        pair: 'focus',
        combined: 'Fund the fix that lets people use the product. Use any time left to learn what Sales can promise. Explain what the choice means for both users and the business.',
        transfer: 'For each spending option, say what it pays for, what must wait, and what it should improve.',
        options: [
          ['Fix account access first. Set one date to review what you learn about sign-up.', 'Finance knows what it’s paying for. Sales asks what it can tell the customer and when.', [10, 4, 4], 'focused', null, null, 2],
          ['Split the work and keep both dates.', 'The dates stay on the slide. Neither team has enough time to finish.', [2, 5, -5], 'split', null, null, 1],
          ['Pause the sign-up redesign and spend the time on access fixes.', 'The fixes can move faster. Sales still needs an update it can share with the customer.', [12, -4, 3], 'paused', null, null, 2]
        ] },
      { title: 'Help Sales before the call', actor: 'Sam · Sales Chief', line: 'My customer call is in an hour. Can I still give them the date we showed?',
        context: 'Sam needs an update now. Your teams can review what they’ve learned in two weeks.',
        callback: { focused: 'You set a date to review what you learn. Sam can share that date if they explain what the review is for.', paused: 'You paused the redesign. Sam needs a new promise to share.' },
        pair: 'context',
        combined: 'Give Sam words they can use before the call. Say when you’ll have enough evidence to make a promise about the release date.',
        transfer: 'Before someone shares a date, write one sentence about what you know and one about what you still need to check.',
        options: [
          ['Let Sam repeat the date. Talk about it with your teams later.', 'The customer expects that date. It’s harder to change the plan once you learn more.', [-4, -8, 4], 'date', null, null, 0],
          ['Agree on what Sam can say today and book a review in two weeks.', 'Sam has a clear update. The customer knows a review date is different from a launch date.', [4, 10, 5], 'briefed', null, null, 1],
          ['Join the call and offer a separate meeting to learn what the customer needs.', 'You learn more from the customer. Preparing for the extra meeting costs more team time.', [7, 6, 2], 'discovery', null, null, 2]
        ] },
      { title: 'Show who is still stuck', actor: 'Alex · Engineering Chief', line: 'Can we share the average? We tested with so few screen reader users. This could slow us down.',
        context: 'More people finished overall. In a small group using access tools, people got stuck in the same place.',
        callback: { briefed: 'Sam knows when the next review is. You can now be clear about what you still don’t know.' },
        pair: 'trust',
        combined: 'Show the overall result and where people got stuck. Be clear that you saw a real problem and still need to learn how often it happens.',
        transfer: 'Share one result that the average hides. Say what decision it changes.',
        options: [
          ['Show the average. Put the smaller group’s results at the end.', 'The average is easy to share. The plan leaves the people in that group stuck.', [-10, -5, 4], 'hidden', null, null, 0],
          ['Ask for a bigger study before offering a plan.', 'A bigger study may show how common the problem is. Nobody gets asked to fix it today.', [3, 0, -5], null, null, null, 2],
          ['Show both results. Ask the team to fix the problem before release.', 'Engineering can see the problem and names someone to fix it. The board knows how much the study can tell them.', [9, 8, 4], 'gate', null, null, 1]
        ] },
      { title: 'Make the plan stick', actor: 'Helena · Finance Chief', line: 'What can we tell the customer next time? And what can I show the board about the money?',
        context: 'The bosses can approve a full plan, fund a short study, or just say they agree.',
        callback: { gate: 'You showed where people get stuck and named who will fix it. You can make the fix part of the plan.' },
        pair: 'close',
        combined: 'Write down what gets paid for, who owns it, and when you’ll check again. Say what would make you move the money. Everyone can then explain the same plan.',
        transfer: 'Write your last slide so someone who missed the meeting can still act on it.',
        options: [
          ['Approve a funded plan. Name the owners, the access fix required before release, and the review date.', 'Finance can explain the spend. Sales knows when to update the customer. Teams know when they can do more.', [6, 9, 13], 'charter', null, null, 2],
          ['Pay for a short study and wait to promise a release.', 'You have time to learn. The team fixing access still needs money to put the fix live.', [5, 3, 4], 'sprint', null, null, 1],
          ['Say both priorities matter. Ask others to work out the details.', 'The meeting ends on a positive note. The same questions come up at the next budget meeting.', [0, 2, -5], null, null, null, 0]
        ] }
    ]
  }
];

const scoreLimit = value => Math.max(0, Math.min(100, value));

const effects = {
  designer: { 2: { reach: { option: 2, delta: [1, 2, 0] } } },
  senior: { 2: { safe: { option: 2, delta: [2, 0, 2] } } },
  lead: { 3: { exception: { option: 2, delta: [0, 2, 2] } } },
  leader: { 3: { gate: { option: 0, delta: [2, 2, 0] } } }
};

function resolveChoice(role, run, optionIndex) {
  const scene = role.scenes[run.index];
  const option = scene.options[optionIndex];
  const supported = Boolean(option[4] && run.prep.includes(option[4]));
  const previous = Object.entries(effects[role.id]?.[run.index] ?? {}).find(([flag, effect]) =>
    effect.option === optionIndex && run.flags.includes(flag));
  const scores = run.scores.map((score, index) => scoreLimit(
    score + option[2][index] + (supported ? option[5][index] : 0) + (previous ? previous[1].delta[index] : 0)
  ));
  return {
    option: optionIndex,
    delta: scores.map((score, index) => score - run.scores[index]),
    scores,
    supported,
    carried: previous ? scene.callback[previous[0]] : '',
    cost: option[6] ?? 0
  };
}

function outcomeFor(role, run) {
  const met = run.scores.filter((score, index) => score >= role.thresholds[index]).length;
  if (met === 3 && (role.id !== 'leader' || ['gate', 'charter'].every(flag => run.flags.includes(flag)))) {
    return { title: 'You got a yes!', text: 'You hit all three goals and gave the team a plan it can carry out.', level: 'secured' };
  }
  if (met >= 2) {
    return { title: 'Almost there.', text: role.id === 'leader' && met === 3
      ? 'You hit the score goals. The board still needs a funded plan and a promise to fix account access before launch.'
      : 'You got some support. See which goal you missed and try a different choice next time.', level: 'conditions' };
  }
  return { title: 'Try a new approach.', text: 'See which choices hurt your scores. Try a different set of answers.', level: 'retry' };
}
