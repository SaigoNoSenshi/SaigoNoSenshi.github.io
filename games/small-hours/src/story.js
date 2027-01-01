// What happens between the cases.
export const CAST = { tomas: { name: 'Lieutenant Villareal' }, severo2: { name: 'Ninong Severo' }, isidro2: { name: 'Isidro Luna' } }
const S = (text, mood) => ({ fig: 'severo2', who: 'severo2', text, mood }), T = (text, mood) => ({ fig: 'tomas', who: 'tomas', text, mood }), Y = (text, fig) => ({ fig, who: 'you', text }), I = (text, mood) => ({ fig: 'isidro2', who: 'isidro2', text, mood })
export const STORY = {
  open: [
    S('Up all night again, hija. Your father was the same. I would find him in the morning asleep on his own bench, with shavings in his hair.'), S('Drink your coffee. There is a policeman on your stairs. He is holding a floor plan and he looks embarrassed.', 'sly'), Y('I carve saints, Ninong. What would the police want with a saint?', 'severo2'),
    T('Miss Alcaraz. Tomas Villareal, Manila police. You made the bishop a model of his altar, so that he could see where the light would fall.'), T('I have a room I cannot understand. I have stood in it for two days. I would like to see all of it at once, from above, the way God does. Or an architect.', 'sly'), Y('I am a woodcarver, Lieutenant. I know how people stand. That is all I know.', 'tomas'), T('Four people have told me where they were standing. I would like to know which of them is made of wood.'),
  ],
  after1: [
    T('The newspaper has asked who built the model. I said it was a consultant. They asked me to spell it.', 'sly'), S('I saw it in the paper. That poor pianist. Eleven years of swallowing it, and then one letter.', 'sad'),
    { env: 'JUL 1937', text: 'It comes on the first of every month. You have never opened one.', btn: 'Put it in the drawer' },
    S('He still writes to you? After fifteen years?', 'sad'), S('You were a child, and you told the truth. You do not owe that man the price of a stamp.'), Y('I know, Ninong.', 'severo2'),
  ],
  after2: [
    { letter: 'ANG BAGONG ARAW\n\nWHO IS THE DOLL HOUSE DETECTIVE?\n\nA young woman in Quiapo builds the scenes of murders for the police, no bigger than a hatbox, and tells them who did it. This newspaper has learned that she has seen one before. She was eight years old, and it was her father\'s.\n\nMore tomorrow.', btn: 'Turn it over' },
    T('I did not give them that. I did not know it.', 'worry'), Y('No. Hardly anybody does.', 'tomas'),
    T('May I ask you something? There is a drawer in your bench that does not close. It is full of envelopes, and they are all from Bilibid.'), Y('They are from the man who killed my father.', 'tomas'), T('What does he say?'), Y('I have no idea.', 'tomas'), { env: 'SEP 1937', text: 'This one is thicker than the others.', btn: 'Put it in the drawer' },
  ],
  after3: [
    { letter: 'ANG BAGONG ARAW\n\nSHE SENT A MAN TO PRISON WITH ONE WORD\n\nIn 1922 a child pointed at her father\'s assistant. There was no other witness. The man has always said that he was not there.\n\nShe was eight. He is still in Bilibid. Did she get it right?', btn: 'Put it in the stove' },
    S('That poor usherette. She saw a hat, and her mind put a face under it. It is the most natural thing in the world.'), S('People see what they already know, hija. It is nobody\'s fault.', 'sad'), Y('She nearly hanged somebody.', 'severo2'), S('Give me those letters. I will burn them for you. You need the drawer.'), Y('They are heavy. I use them to press the glue joints.', 'severo2'), S('As you like. Drink your coffee.', 'calm'),
  ],
  after4: [
    T('There is a prisoner at Bilibid who reads about you in the newspaper. He asked the warden for me by name. Isidro Luna.', 'sad'), T('He did not ask me for a lawyer. He gave me one question to carry. He said, "Ask her how tall she was."'), Y('How tall I was?', 'tomas'),
    T('And there is this. I went back to 1922, as you asked. There was a feast in Paete in May, with a procession. I have the list of guests.', 'worry'), T('Lucero played the organ. Miss Ayala kept the lodgings. Arnaiz took the photographs. Ledesma lent his ship. All four of your dead people were in your father\'s house the week that he died.', 'shock'), Y('Then it was never four cases.', 'tomas'), T('No. It was one. And somebody has been tidying it up.'),
    { env: 'NOV 1937', text: 'You take the knife you use for basswood, and you open it.', btn: 'Read it' },
    { letter: 'Remedios,\n\nThey say in the paper that you go and stand where the people stood. I thought that was a good way to do it.\n\nI have written this in every letter, so you will have read it many times or not at all. I am not angry with you. I was never angry with you. You were eight. You came up to my belt.\n\nI only want to ask you what you could see from there.\n\nThe boatman has died, and his daughter has sent me his book. I think you should have it. I put it in with this.\n\nI hope you still have the saint. He was good work. Your father did the face, but I did the hands.\n\nIsidro Luna', btn: 'Put it down' },
    Y('Lieutenant. Do you still have the court record?', 'tomas'), T('I brought it with me. I will need to find you the measurements of the house.'), Y('No. You will not.', 'tomas'),
  ],
  ending: [
    T('He is at the side gate. They gave him back the clothes he came in with. They do not fit him any more.', 'sad'), T('I will wait here. Take as long as you want.'),
    I('You got tall.'), Y('I saw the saint. I saw the shirt, and the hand, and I said your name.', 'isidro2'), I('I know. I worked it out in the second year. I had carried him in myself.', 'calm'), Y('You could have told them.', 'isidro2'), I('I told everybody. I told the warden\'s dog.', 'sly'),
    I('I did not write so that you would get me out. I want you to know that. I wrote because I did not want you to be a grown woman and still be afraid of me at the bottom of the stairs.', 'sad'), Y('A hundred and eighty letters. I never opened one.', 'isidro2'), I('Then you have a lot to read.', 'calm'), Y('I kept him. The saint. He needs work. The rain got into one of his hands.', 'isidro2'), I('Which hand?'), Y('The one on his heart.', 'isidro2'), I('That was the good one. I spent a week on that one.', 'calm'), I('Well. I have some time. Have you got a gouge I could use?', 'calm'),
  ], 
  credits: 'Story, models, figures, music and code made for JP Betis. Instruments from the tonejs-instruments sample library (CC BY 3.0). Voices by ElevenLabs. Sound effects from public domain collections. The people and the crimes are invented. Capiz, tides and mirrors work as described.',
}
STORY.ending.dry = true; STORY.ending.music = 'ending'
