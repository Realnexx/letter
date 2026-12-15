export interface Cue { start: number; end: number; text: string }
export interface WordCue { start: number; end: number; block: string; index: number }
export interface Message {
 id:string; title:string; subtitle:string; greeting:string; paragraphs:string[]; signature:string;
 narrator:string; voice:string; audio:string|null; cues:Cue[];
 treatment:'botanical'|'scrapbook'|'memories'|'stars'|'intimate';images:{src:string;alt:string}[];words?:WordCue[];
}
export const settings={recipient:'you',sender:'Someone who cares',isSample:false};
// Christmas letters are read at your own pace, with background music.
const quiet={narrator:'Read at your own pace',voice:'A Christmas letter',audio:null,cues:[],images:[]};
export const messages:Message[]=[
 {...quiet,id:'christmas',title:'A little Christmas magic',subtitle:'A Christmas greeting, wrapped in words.',greeting:'Merry Christmas!',paragraphs:[
 'Of all the things that can be wrapped and placed beneath a tree, a few sincere words felt like a lovely thing to give you. So here they are: a small pause in the festive rush, just for you.',
 'I hope your Christmas has room for everything that makes you feel at home. Good food, familiar voices, a favourite song, and moments you do not have to hurry through.',
 'May you feel remembered and appreciated this season. Maligayang Pasko. I hope something about today gives you a reason to smile.'
 ],signature:'With warm Christmas wishes',treatment:'botanical'},
 {...quiet,id:'appreciation',title:'The gifts you bring',subtitle:'Some gifts never need a ribbon.',greeting:'A little thank-you,',paragraphs:[
 'For your kindness. Even a small act of care can make an ordinary day easier for someone. I hope the kindness you share finds its way back to you this Christmas.',
 'For being yourself. The season can come with so many expectations, but you do not need to become someone else to deserve a place at the table.',
 'For being part of this world. This little Christmas greeting is a simple way to say that you are appreciated, today and beyond the holidays.'
 ],signature:'With appreciation',treatment:'scrapbook'},
 {...quiet,id:'warmth',title:'A little warmth for you',subtitle:'A quiet thought among the Christmas lights.',greeting:'A little Christmas thought,',paragraphs:[
 'Christmas can be bright and busy, but I wanted this little corner to feel calm. A place where you can take a breath, read a few kind words, and stay for a moment.',
 'I care about how you are doing, and I hope this season is gentle with you. May there be people you can relax around, conversations that leave you feeling heard, and time to enjoy the little things.',
 'There is no grand message to figure out here. Just a Christmas greeting from someone who wanted to make something thoughtful for you. I hope it brings a little warmth to your day.'
 ],signature:'With a little Christmas cheer',treatment:'intimate'},
 {...quiet,id:'wishes',title:'Wishes beneath the stars',subtitle:'For Christmas, and the days that follow.',greeting:'My Christmas wishes for you,',paragraphs:[
 'I wish you peace. Not a perfect life, but moments when you can set things down, breathe a little easier, and feel content with where you are.',
 'I wish you joy that feels like your own. May it arrive in a favourite meal, an unexpected laugh, a Christmas song, or an afternoon spent doing something you love.',
 'I wish you courage for the year ahead. Time to try, room to learn, and enough gentleness to begin again when you need to.',
 'And I wish you a Christmas that leaves you with something good to carry forward: a little hope, a little rest, and the feeling that you matter.'
 ],signature:'Wishing you peace and joy',treatment:'stars'},
 {...quiet,id:'last',title:'Carry the light with you',subtitle:'One last wish before you go.',greeting:'Before you close this letter,',paragraphs:[
 'When the decorations come down and the season grows quiet, I hope some of its warmth stays with you. There is still room for kindness, small celebrations, and good things to look forward to.',
 'Thank you for taking a moment to open this little gift. I hope you leave it feeling a little lighter than when you arrived.',
 'Merry Christmas. May the year ahead bring you good company, fresh possibilities, and plenty of ordinary days that turn out to be wonderful.'
 ],signature:'Maligayang Pasko',treatment:'intimate'}
];
