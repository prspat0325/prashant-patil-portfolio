import profile from '../data/profile'

const [cka, kcsa] = profile.certifications
const [masters] = profile.education
const wing = profile.projects.find((p) => p.link)
const [nasdaq] = profile.experience

/* People. `talks` are taken in turn each time you press A. A line is text, or a question with answers:
   { q, a: [[label, reply lines], ...] }. `hi` is said as you walk up, and `idle` when nobody is near. */
export const NPCS = [
  {
    look: 'prashant', name: profile.identity.name, x: 21, y: 19, dir: 'left', hi: ['Hey, come say hi!', 'Good to see you again!'], idle: ['Pipeline’s green. Nice.'],
    talks: [
      [...profile.lede, { q: 'What would you like to know?', a: [
        ['What do you do all day?', [nasdaq.bullets[7], nasdaq.bullets[4]]],
        ['What do you build for fun?', ['Project Atlas turns a phone into a remote for your computer. WingGrid is a live food ordering site.', 'Both are in the lab with the dome, up north-east.']],
        ['Just looking around', ['Take your time. The benches are comfy.']],
      ] }],
      [{ q: 'Back again! Want a tip on where to go?', a: [
        ['Show me certificates', ['Head north from the plaza. The hall has all six.']],
        ['Show me war stories', ['The repair shop, south-east. Three production issues and how I fixed them.']],
        ['How do I reach you?', ['The post office is south-west of here, or try the red mailbox beside it.']],
      ] }],
    ],
  },
  {
    look: 'captain', name: 'Captain', x: 19, y: 34, dir: 'up', hi: ['Ahoy!', 'Mind the edge!'], idle: ['Tide’s coming in.', 'Steady as she goes.'],
    talks: [
      ['Kubernetes is Greek for helmsman, so we feel at home here.', `Prashant holds the ${cka.name} and the ${kcsa.name}. Both are on show at the hall up north.`],
      [{ q: 'Ever steered a ship?', a: [['Aye, Captain!', ['Ha! Then you know: small corrections, early and often.']], ['Only a cluster', ['Same job. More containers, less seasickness.']]] }],
      ['See that sailboat? Out there every day. Never in a hurry.'],
    ],
  },
  {
    look: 'gardener', name: 'Gardener', x: 11, y: 19, dir: 'up', roam: 1, hi: ['Lovely day!', 'Watch the carrots!'], idle: ['Grow, little carrots.', 'Needs more water.'],
    talks: [
      ['Hold B while you walk and you’ll run.', 'The red-roofed cottage is where you can read about Prashant.'],
      [{ q: 'Do you talk to plants? I do.', a: [['All the time', ['Then go and say hello to a tree. They answer, you know.']], ['Plants can’t hear', ['Try that big one over there, then tell me again.']]] }],
      ['Give a tree a good shake and see what falls out.'],
    ],
  },
  {
    look: 'engineer', name: 'Engineer', x: 32, y: 26, dir: 'down', roam: 1, hi: ['Careful, wet paint.', 'Oh, hello!'], idle: ['It worked yesterday…', 'Aha! Found it.'],
    talks: [
      [`There are ${profile.incidents.length} root cause stories in the repair shop.`, 'Each one has the symptom, the cause and the fix.'],
      [{ q: 'Something is broken. What do you check first?', a: [['The logs', ['Good answer. You can stay.']], ['What changed', ['Very good answer. It’s nearly always that.']], ['Turn it off and on', ['Ha! It works more often than I’d like to admit.']]] }],
    ],
  },
  {
    look: 'student', name: 'Student', x: 12, y: 10, dir: 'left', roam: 1, hi: ['Hi there!', 'Shh, studying. Just kidding!'], idle: ['Exam next week…', 'One more chapter.'],
    talks: [
      [`${masters.degree}, ${masters.percentage}.`, `That was ${masters.school}, in ${masters.date}. The schoolhouse has the rest.`],
      [{ q: 'I can’t decide. Tea or coffee for revision?', a: [['Tea', ['Chai it is. Thank you!']], ['Coffee', ['Strong choice. I’ll be up all night.']]] }],
    ],
  },
  {
    look: 'visitor', name: 'Visitor', x: 31, y: 10, dir: 'down', roam: 1, hi: ['Oh, another visitor!', 'Found the lab yet?'], idle: ['So pretty here.', 'Where’s my map?'],
    talks: [
      ['The lab with the dome is where the projects live.', `${wing.name.split(':')[0]} is live, and you can open it from in there.`],
      ['I sat on a bench by the fountain for an hour. Best part of my trip.', 'You should try it. Walk up to one and press A.'],
    ],
  },
  {
    look: 'kid', name: 'Kid', x: 24, y: 16, dir: 'down', roam: 2, quick: true, hi: ['Hi hi hi!', 'Wanna play?'], idle: ['Wheee!', 'Can’t catch me!'],
    talks: [
      [{ q: 'Quiz time! What does “kubectl get pods” do?', a: [['Lists the pods', ['Correct! You win a pretend sticker.']], ['Finds some peas', ['Hahaha! Nooo. It lists running containers. But I like yours better.']]] }],
      [{ q: 'Did you pet the dog yet?', a: [['Yes!', ['He follows you after, right? He’s the best.']], ['Not yet', ['Go go go! He’s right there by the fountain!']]] }],
      ['If you run at the birds they all fly up. Don’t worry, they come back.'],
    ],
  },
  {
    look: 'sailor', name: 'Old sailor', x: 24, y: 18, dir: 'down', sit: true, hi: ['Room for one more here.', 'Sit down, sit down.'], idle: ['Ahh. Good bench.', 'Listen to that fountain.'],
    talks: [
      ['Forty years at sea, and this bench is my favourite harbour.', { q: 'What brings you to town?', a: [['Looking to hire', ['Then talk to Prashant, just by the fountain. The post office has the address.']], ['Just wandering', ['The best way to travel. Sit with me a while.']]] }],
      ['When I was young we moved every crate by hand.', 'Now it’s all containers. Can’t say I miss the backache.'],
      ['The gulls will steal your lunch. Don’t say I didn’t warn you.'],
    ],
  },
  {
    look: 'fisher', name: 'Fisher', x: 23, y: 35, dir: 'right', hi: ['Shh… they’re biting.', 'Quiet feet, please.'], idle: ['Come on, little fish.', 'Almost had it!'],
    talks: [
      [{ q: 'Caught nothing all morning. Should I stay?', a: [['One more try', ['That’s the spirit. Retry with patience.']], ['Go have lunch', ['Now that is wisdom.']]] }],
      ['Face the water and press A. You can skip a stone, if you do it quietly.'],
    ],
  },
  { look: 'dog', name: 'Dog', x: 23, y: 20, dir: 'left', roam: 3, pet: true, hi: ['Woof?'], says: ['Woof! ♥', 'Arf arf!', '*happy wiggle*', '*rolls over*'], me: ['Good boy!', 'Who’s a good dog?', 'Come on, let’s walk!'] },
  { look: 'cat', name: 'Cat', x: 10, y: 18, dir: 'left', pet: true, hi: ['Mrrp?'], says: ['Purrrr…', 'Meow.', '*slow blink*', '*pretends not to care*'], me: ['Hello, kitty.', 'Pspsps…'] },
]

/* Things. Each press takes the next pair: what you say, then how it answers. `fx` is what you see happen. */
const TREE = [['Hello, tree.', '*rustle rustle*'], ['Nice weather up there?', '*happy swaying*'], ['Can I tell you a secret?', '…leaf it with me.'], ['You’re a good listener.', '*drops a leaf on you*']]
const BUSH = [['Anyone in there?', '*rustle*'], ['Boo!', '*startled rustle*'], [null, 'A butterfly was hiding here.']]
const FRONT = [[null, 'The door is round the front.'], ['*knock knock*', 'Try the front door!']]
const VEG = [['Looking tasty.', 'Not ripe yet!'], ['Grow well!', '*wiggles its leaves*']]

export const REACT = {
  tree: { fx: 'fruit', lines: TREE }, 'tree-pink': { fx: 'petals', lines: [['You smell lovely.', '*blushes pink*'], ...TREE] }, 'tree-gold': { fx: 'gold', lines: [['Autumn already?', 'I’m just early.'], ...TREE] },
  pine: { fx: 'needles', lines: [['Hey, tall one.', '*creeeak*'], ['Do you ever get lonely?', 'I pine for company.'], ...TREE.slice(2)] },
  palm: { fx: 'coconut', lines: [['Any coconuts?', '*thunk*'], ['Beach life, eh?', '*sways to the waves*']] },
  'bush-0': { fx: 'needles', lines: BUSH }, 'bush-1': { fx: 'petals', lines: BUSH }, 'bush-2': { fx: 'petals', lines: BUSH },
  rock: { fx: 'dust', lines: [['Hello, rock.', '…'], ['Still here?', '…solid as ever.']] }, 'rock-big': { fx: 'dust', lines: [['How long have you been here?', 'A few million years.'], ['Busy day?', '…']] },
  fence: { fx: 'dust', lines: [['*tap tap*', 'Good, sturdy fence.'], [null, 'Freshly painted.']] },
  lamp: { fx: 'lamp', lines: [['*click*', null]] },
  umbrella: { fx: 'sparkle', lines: [['Ahh, shade.', null], ['Five more minutes…', null]] },
  barrel: { fx: 'dust', lines: [['*knock knock*', '*hollow echo*'], ['Hellooo?', 'Hellooo… ellooo… looo…']] },
  fountain: { fx: 'splash', lines: [['*flips a coin in*', 'Plink! Make a wish.'], ['I wish for zero downtime.', '*hopeful splash*'], ['*splashes water*', 'Splosh!']] },
  pond: { fx: 'splash', lines: [['Hello, ducks!', 'Quack!'], ['*throws some bread*', 'Quack quack quack!'], ['Lovely swimming.', '*proud paddling*']] },
  sea: { fx: 'splash', lines: [['*skips a stone*', 'Plip… plip… plop.'], ['*skips another*', 'Five bounces! A record.'], [null, 'A fish jumps out and waves.']] },
  ship: { fx: 'splash', lines: [['Permission to come aboard?', 'TOOOOT!'], ['Where are you headed?', 'Production. Calm seas today.']] },
  sailboat: { fx: 'splash', lines: [['Ahoy!', '*bobs hello*']] },
  'veg-0': { fx: 'needles', lines: VEG }, 'veg-1': { fx: 'needles', lines: VEG },
  ...Object.fromEntries(['school', 'hall', 'lab', 'home', 'office', 'dojo', 'post', 'repair'].map((k) => [k, { lines: FRONT }])),
}

// Thoughts while sitting on a bench
export const SITTING = ['Ahh, that’s better.', 'I could stay here all day.', 'The fountain is so calming.', 'Look at those clouds.', 'What a nice little town.', 'Okay… five more minutes.']
