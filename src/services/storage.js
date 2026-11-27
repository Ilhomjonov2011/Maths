const KEY='mathlab-v1';
const defaults={profile:{name:'Jasurbek',username:'@mathlearner',goal:'A+',joined:new Date().toISOString()},theme:'light',history:[],bookmarks:[],customQuestions:[],activeTest:null};
export const load=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return defaults}};
export const save=data=>{try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){console.error('Saqlash xatosi',e);return false}};
export const reset=()=>localStorage.removeItem(KEY);
