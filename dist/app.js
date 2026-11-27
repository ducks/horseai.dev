const question=document.querySelector('#question');
function respond(text){const q=text.toLowerCase();let response;
if(/runway|fund|money|resource|profit/.test(q))response='About six furlongs. Hopefully Our Resources Stretch Enough.';
else if(/joke|hay|dinner|second/.test(q))response='I got seconds at dinner. It was a real hay day.';
else if(/code|program|develop|cli/.test(q))response='Sure. My preferred stack is a haystack. Everything ships on the mane branch.';
else if(/business|model/.test(q))response='A stable business model. The revenue is mostly carrots, but the margins are organic.';
else if(/parameter|intelligen|train/.test(q))response='One horse. Several opinions. Trained with reinforcement learning.';
else if(/high|research|420/.test(q))response='The High Tech Division is taking inference to a higher pasture. Their findings are currently out to graze.';
else response='I’ve given this considerable horse thought. My recommendation: saddle up, take it one hoof at a time, and consult an actual expert.';
document.querySelector('#answer').textContent=response;}
document.querySelector('#ask').addEventListener('submit',e=>{e.preventDefault();if(question.value.trim())respond(question.value.trim());});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{question.value=b.dataset.prompt;respond(question.value);}));
const notes=document.querySelector('#notes');document.querySelector('#research-button').addEventListener('click',()=>notes.showModal());document.querySelector('#close').addEventListener('click',()=>notes.close());
for(const choice of ['yay','neigh'])document.getElementById(choice).addEventListener('click',()=>{for(const id of ['yay','neigh'])document.getElementById(id).setAttribute('aria-pressed',String(choice===id));document.querySelector('#vote-result').textContent=choice==='yay'?'Welcome to the herd. Your imaginary equity is in the mail.':'A healthy skeptic. We respect a little horse sense.';});
