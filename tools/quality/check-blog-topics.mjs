/* Isolated logic check: real post index, fake minimal DOM.
   This verifies category coverage and reset, not visual browser behavior. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read = name => fs.readFileSync(new URL('../../'+name, import.meta.url),'utf8');
const payload={};
vm.runInNewContext(read('posts.js').replace(/^const BLOG_POSTS=/,'globalThis.BLOG_POSTS='),payload);
const posts=payload.BLOG_POSTS;
const buttons=[];
const cardList=posts.map(p=>({hidden:false,getAttribute:()=>'/fa/article-'+p.id+'.html'}));
const label={textContent:''}, count={textContent:''};
const btnBox={append(b){buttons.push(b)},querySelectorAll(){return buttons}};
const root={hidden:true,querySelector(s){return s==='.topic-filter-buttons'?btnBox:label}};
const container={querySelectorAll(){return cardList}};
const document={
 documentElement:{lang:'fa'},
 getElementById(id){return id==='blogTopicFilter'?root:container},
 querySelector(){return count},
 createElement(){return {dataset:{},setAttribute(k,v){this[k]=v},addEventListener(k,fn){this.click=fn}}}
};
vm.runInNewContext(read('assets/scripts/blog-topics.js'),{
 BLOG_POSTS:posts,document,location:{href:'http://localhost/fa/blog.html',search:''},
 URLSearchParams,URL,history:{replaceState(){}},MutationObserver:class{observe(){}}
});
assert.equal(root.hidden,false);
assert.equal(buttons.length,7);
const visible=()=>cardList.flatMap((c,i)=>c.hidden?[]:[posts[i].id]);
assert.equal(visible().length,posts.length);
const union=new Set();
for(const button of buttons.slice(1)){
 button.click();
 const v=visible();
 v.forEach(id=>union.add(id));
 assert.ok(v.length>0 && v.length<posts.length,button.dataset.topic);
 assert.equal(button['aria-pressed'],'true');
 console.log(button.dataset.topic,v.length);
}
for(const id of posts.map(p=>p.id))assert.ok(union.has(id),'Missing from topic taxonomy: '+id);
buttons[0].click();
assert.equal(visible().length,posts.length);
console.log('All',posts.length,'articles covered; category selection and reset passed.');
